/* eslint-disable @typescript-eslint/no-explicit-any */
import { PopulatedProduct, VariantOptions } from "@/app/types/types";
import { ConnectDB } from "@/lib/db";
import Cart from "@/models/Cart";
import Product from "@/models/Product";
import mongoose from "mongoose";

export class CartServiceError extends Error {
    status: number;

    constructor(message: string, status = 400) {
        super(message);
        this.name = "CartServiceError";
        this.status = status;
    }
}

export function normalizeOptions(raw: unknown): VariantOptions {
    if (!raw) return {};
    const entries =
        raw instanceof Map
            ? Array.from(raw.entries())
            : typeof raw === "object"
                ? Object.entries(raw as Record<string, unknown>)
                : [];

    const normalized: VariantOptions = {};
    for (const [key, value] of entries) {
        const cleanKey = String(key).trim();
        const cleanValue = String(value ?? "").trim();
        if (cleanKey && cleanValue) {
            normalized[cleanKey] = cleanValue;
        }
    }
    return normalized;
}

export function areOptionsEqual(a: VariantOptions, b: VariantOptions): boolean {
    const keysA = Object.keys(a);
    const keysB = Object.keys(b);
    if (keysA.length !== keysB.length) return false;
    return keysA.every((key) => b[key] === a[key]);
}

//GET 
export async function getUserCart(userid: string) {
    await ConnectDB();
    await syncCartWithStock(userid);
    const userCart = await Cart.findOne({ userId: userid })
        .populate({
            path: "products.productId",
            populate: {
                path: "category",
                select: "title",
            },
        })
        .lean();
    if (!userCart) {
        throw new CartServiceError("Cart not found", 404);
    }

    const totalPrice = Number(
        (userCart.products ?? [])
            .reduce((sum: number, item: any) => {
                const productPrice = Number(item.productId?.price ?? 0);
                return sum + productPrice * Number(item.quantity ?? 0);
            }, 0)
            .toFixed(2)
    );

    return {
        ...userCart,
        totalPrice,
    };
}

type AddToCartInput = {
    userid: string;
    productId: string;
    quantity?: number;
    selectedOptions?: VariantOptions;
};

//POST 
export async function addToCart({
    userid,
    productId,
    quantity = 1,
    selectedOptions = {},
}: AddToCartInput) {
    await ConnectDB();

    if (!mongoose.Types.ObjectId.isValid(productId)) {
        throw new CartServiceError("Invalid product ID", 400);
    }
    if (!Number.isInteger(quantity) || quantity < 1) {
        throw new CartServiceError("Quantity must be at least 1", 400);
    }

    // Always validate stock and variants from DB
    const product = await Product.findById(productId).select("totalStock variants isActive");
    if (!product || !product.isActive) {
        throw new CartServiceError("Product not found", 404);
    }

    const incomingOptions = normalizeOptions(selectedOptions);
    const variants = Array.isArray(product.variants) ? product.variants : [];
    const hasVariants = variants.length > 0;

    let maxStock = Number(product.totalStock ?? 0);
    let canonicalOptions: VariantOptions = {};

    if (hasVariants) {
        const matchedVariant = variants.find((v: any) =>
            areOptionsEqual(normalizeOptions(v.options), incomingOptions)
        );
        if (!matchedVariant) {
            throw new CartServiceError("Please select valid product options", 400);
        }
        maxStock = Number(matchedVariant.stock ?? 0);
        canonicalOptions = normalizeOptions(matchedVariant.options);
    } else if (Object.keys(incomingOptions).length > 0) {
        throw new CartServiceError("This product does not support variant options", 400);
    }

    let cart = await Cart.findOne({ userId: userid });
    if (!cart) {
        cart = new Cart({
            userId: userid,
            products: [],
            totalQuantity: 0,
        });
    }

    const existingItem = cart.products.find(
        (p: any) =>
            p.productId.toString() === productId &&
            areOptionsEqual(normalizeOptions(p.selectedOptions), canonicalOptions)
    );

    const existingQty = existingItem ? Number(existingItem.quantity ?? 0) : 0;
    const nextQty = existingQty + quantity;

    if (maxStock <= 0) {
        throw new CartServiceError("This product option is out of stock", 400);
    }
    if (nextQty > maxStock) {
        const message =
            existingQty >= maxStock
                ? `You already added all ${maxStock} available item(s) to your cart`
                : `Only ${maxStock} item(s) available in stock, and you already added ${existingQty}`;
        throw new CartServiceError(message, 400);
    }

    if (existingItem) {
        existingItem.quantity = nextQty;
    } else {
        cart.products.push({
            productId,
            quantity,
            selectedOptions: canonicalOptions,
        });
    }

    await cart.save();
    return cart;
}

// PATCH
export async function editCartItem(
    userid: string,
    itemId: string,
    quantity: number
) {
    await ConnectDB();
    if (!mongoose.Types.ObjectId.isValid(itemId)) {
        throw new CartServiceError("Invalid cart item ID", 400);
    }
    if (!Number.isInteger(quantity) || quantity < 0) {
        throw new CartServiceError("Invalid quantity", 400);
    }
    const cart = await Cart.findOne({ userId: userid });
    if (!cart) {
        throw new CartServiceError("Cart not found", 404);
    }

    const item = cart.products.find(
        (item: any) => item._id.toString() === itemId
    );

    if (!item) {
        throw new CartServiceError("Item not found", 404);
    }

    // If quantity is 0, remove the item
    if (quantity === 0) {
        cart.products = cart.products.filter(
            (product: any) => product._id.toString() !== itemId
        );
        await cart.save();
        return cart;
    }
    const product = await Product.findById(item.productId).select(
        "totalStock variants isActive"
    );
    if (!product || !product.isActive) {
        throw new CartServiceError("Product not found", 404);
    }
    const variants = Array.isArray(product.variants)
        ? product.variants
        : [];

    let maxStock = Number(product.totalStock ?? 0);

    if (variants.length > 0) {
        const itemOptions = normalizeOptions(item.selectedOptions);
        const matchedVariant = variants.find((variant: any) =>
            areOptionsEqual(
                normalizeOptions(variant.options),
                itemOptions
            )
        );
        if (!matchedVariant) {
            throw new CartServiceError(
                "Cart item options are no longer valid",
                400
            );
        }
        maxStock = Number(matchedVariant.stock ?? 0);
    }

    if (quantity > maxStock) {
        throw new CartServiceError(
            maxStock > 0
                ? `Only ${maxStock} item(s) available in stock`
                : "This product option is out of stock",
            400
        );
    }
    item.quantity = quantity;

    await cart.save();
    return cart;
}


//DELETE
export async function deleteCartItem(userid: string, itemId: string) {
    await ConnectDB()
    const cart = await Cart.findOne({ userId: userid })
    if (!cart) {
        throw new CartServiceError("Cart not found", 404);
    }

    const itemExists = cart.products.some(
        (p: any) => p._id.toString() === itemId
    );

    if (!itemExists) {
        throw new CartServiceError("Cart item not found", 404);
    }
    cart.products = cart.products.filter((p: any) => p._id.toString() !== itemId)
    await cart.save()
    return cart
}

//reset
export async function resetCart(userId: string) {
    const userCart = await Cart.findOne({ userId })
    if (!userCart) {
        throw new CartServiceError("cart not found", 404);
    }
    userCart.products = [];
    await userCart.save();
    return userCart;
}

//sync cart with stock
// sync cart with stock
async function syncCartWithStock(userid: string) {
    await ConnectDB();

    const userCart = await Cart.findOne({ userId: userid })
        .populate("products.productId");

    if (!userCart) {
        throw new CartServiceError("Cart not found", 404);
    }

    const updatedProducts = [];

    for (const item of userCart.products) {
        const product = item.productId as unknown as PopulatedProduct | null;

        // Remove deleted or inactive products
        if (!product || !product.isActive) {
            continue;
        }

        let availableStock = 0;

        const hasVariants = product.variants && product.variants.length > 0;

        if (hasVariants) {
            const selectedOptions = normalizeOptions(item.selectedOptions);

            const matchedVariant = product.variants!.find((variant) =>
                areOptionsEqual(
                    selectedOptions,
                    normalizeOptions(variant.options)
                )
            );

            // Remove item if selected variant no longer exists
            if (!matchedVariant) {
                continue;
            }

            availableStock = matchedVariant.stock;

        } else {
            // Remove invalid options from non-variant products
            const selectedOptions = normalizeOptions(item.selectedOptions);

            if (Object.keys(selectedOptions).length > 0) {
                continue;
            }

            availableStock = product.totalStock;
        }

        // Remove item if no stock is available
        if (availableStock <= 0) {
            continue;
        }

        // Reduce quantity if it exceeds available stock
        if (item.quantity > availableStock) {
            item.quantity = availableStock;
        }

        updatedProducts.push(item);
    }

    userCart.products = updatedProducts;
    await userCart.save();

    return userCart;
}
