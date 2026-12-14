/* eslint-disable @typescript-eslint/no-explicit-any */
import { ICart, ICartItem } from "@/app/types/types";
import mongoose from "mongoose";

const cartItemSchema = new mongoose.Schema<ICartItem>({
    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true,
    },
    quantity: {
        type: Number,
        required: true,
    },

    price: {
        type: Number,
        required: true,
    },

    selectedOptions: {
        type: Map,
        of: String,
        default: {},
    },
})
const cartSchema = new mongoose.Schema<ICart>(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        products: [cartItemSchema],
        totalPrice: {
            type: Number,
            required: true,
            default: 0,
        },

        totalQuantity: {
            type: Number,
            required: true,
            default: 0,
        },
    },
    { timestamps: true }
)
//DRY before save the cart recalc totalquantity & totalprice
cartSchema.pre("save",function(){
    this.totalQuantity=this.products.reduce((total: number, item: any) => total + item.quantity, 0);
    this.totalPrice=this.products.reduce((total: number, item: any) => total + item.price * item.quantity, 0);
})
if (process.env.NODE_ENV !== "production" && mongoose.models.Cart) {
    delete mongoose.models.Cart;
}

const Cart = mongoose.models.Cart || mongoose.model<ICart>("Cart", cartSchema);
export default Cart
