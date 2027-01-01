import { IAddress, PopulatedProduct, VariantOptions } from "@/app/types/types";
import { ConnectDB } from "@/lib/db";
import Cart from "@/models/Cart";
import mongoose from "mongoose";
import { areOptionsEqual, normalizeOptions } from "./cart.service";
import Order from "@/models/Orders";
import Product from "@/models/Product";
import { saveRecentUserAddress } from "./user.service";

export class OrderServiceError extends Error {
    status: number;
    constructor(message: string, status = 400) {
        super(message);
        this.name = 'OrderServiceError';
        this.status = status
    }
}

export interface CreateCODOrderInput {
    userId: string,
    address: IAddress
}

export async function getUserOrder( orderId: string,userId: string) {
    await ConnectDB()
    if(!mongoose.Types.ObjectId.isValid(orderId)) return null
    const order = await Order.findOne({ _id: orderId, user: userId }).lean()
    return order
}
export async function createCODOrder({ userId, address }: CreateCODOrderInput) {
    await ConnectDB();

    //validate user id 
    if (!mongoose.Types.ObjectId.isValid(userId)) {
        throw new OrderServiceError(
            "Invalid user ID",
            401
        );
    }

    //start mongoDB transaction - to do all steps for different products together as one block (DB should be on atlas)
    const session = await mongoose.startSession()

    try {
        let createdOrder = null;

        //write our code inside mongo transaction
        await session.withTransaction(async () => {
            //get user cart
            const cart = await Cart.findOne({ userId })
                .populate("products.productId")
                .session(session)
            if (!cart || cart?.products.length === 0)
                throw new OrderServiceError("Your cart is empty");

            //prepare order items and calc subtotal
            const orderDetails = [];
            let subTotal = 0;

            for (const item of cart.products) {

                if (!Number.isInteger(item.quantity) || item.quantity <= 0) {
                    throw new OrderServiceError(
                        "Invalid product quantity"
                    );
                }

                const product = item.productId;
                if (!product || !product.isActive)
                    throw new OrderServiceError("product unavailable", 409)
                const selectedOptions = normalizeOptions(item.selectedOptions)
                await deductProductStock(product, item.quantity, selectedOptions, session);
                const itemPrice = product.price;
                subTotal += itemPrice * item.quantity;

                //order item snapshot
                orderDetails.push({
                    proID: product._id,
                    title: product.title,
                    quantity: item.quantity,
                    price: itemPrice,
                    selectedOptions,
                })
            }

            subTotal = Number(subTotal.toFixed(2))
            const shippingFee = subTotal >= 100 ? 0 : 10
            const totalPrice = Number((subTotal + shippingFee).toFixed(2));

            //create order in db
            const [order] = await Order.create(
                [
                    {
                        user: new mongoose.Types.ObjectId(userId),
                        orderDetails,
                        paymentMethod: "cod",
                        paymentStatus: "pending",
                        orderStatus: "confirmed",
                        address,
                        subTotal,
                        totalPrice,
                        shippingFee,
                        stockDeducted: true
                    },
                ],
                { session }
            )

            // Save the latest shipping address in the user's saved addresses.
            await saveRecentUserAddress(userId, address, session);

            //clear cart
            const result = await Cart.updateOne(
                { _id: cart._id, userId: userId },
                {
                    $set: {
                        products: [],
                        totalQuantity: 0,
                        totalPrice: 0,
                    }
                },
                { session }
            )

            if (result.matchedCount !== 1) {
                throw new OrderServiceError(
                    "Could not clear cart",
                    500
                );
            }
            createdOrder = order
        })
        return createdOrder;

    } finally {
        await session.endSession();
    }
}


async function deductProductStock(product: PopulatedProduct, quantity: number, selectedOptions: VariantOptions, session: mongoose.ClientSession) {

    const hasVariants = Boolean(product.variants && product.variants.length > 0)
    if (hasVariants) {
        //find variant equal to selected options from user
        const variant = product.variants!.find((item) => {
            return areOptionsEqual(
                selectedOptions,
                normalizeOptions(item.options)
            )
        })
        if (!variant) {
            throw new OrderServiceError(
                `${product.title}: Selected options are unavailable, delete it from cart`,
                404
            )
        }

        // Some existing variant documents do not persist subdocument _ids.
        // Match the canonical option values and stock instead of a hydrated _id.
        const elemMatchQuery = {
            stock: { $gte: quantity },
            ...Object.fromEntries(
                Object.entries(normalizeOptions(variant.options)).map(([key, value]) => [
                    `options.${key}`,
                    value,
                ])
            ),
        };

        //deduct stock
        const updatedProduct = await Product.findOneAndUpdate(
            {
                _id: product._id,
                isActive: true,
                variants: {
                    $elemMatch: elemMatchQuery,
                },
            },
            {
                $inc: {
                    "variants.$.stock": -quantity,
                    totalStock: -quantity,
                }
            },
            {
                session,
            }
        )
        if (!updatedProduct) {
            throw new OrderServiceError(
                `${product.title} not enough stock`,
                409
            )
        }
        return;
    }

    //product without variants
    if (Object.keys(selectedOptions).length > 0) {
        throw new OrderServiceError(
            `${product.title} does not have variants`,
            404
        );
    }

    const updatedProduct = await Product.findOneAndUpdate(
        {
            _id: product._id,
            isActive: true,
            totalStock: { $gte: quantity },
            $or: [
                { variants: { $exists: false } },
                { variants: { $size: 0 } },
                { variants: null }
            ]
        },
        {
            $inc: {
                totalStock: -quantity
            }
        },
        {
            session
        }
    )

    if (!updatedProduct) {
        throw new OrderServiceError(
            `${product.title} not enough stock`,
            409
        )
    }

}

