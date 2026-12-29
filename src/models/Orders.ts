import { IAddress, IOrder, IOrderPro } from "@/app/types/types";
import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema<IOrderPro>({
    proID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true,
    },
    title: {
        type: String,
        required: true
    },
    quantity: {
        type: Number,
        required: true,
        default: 1
    },
    price: {
        type: Number,
        required: true
    },
    selectedOptions: {
        type: Map,
        of: String,
        default: {},
    },
})
const addressSchema = new mongoose.Schema<IAddress>({
    country: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    street: { type: String, required: true, trim: true },
    building: { type: String, trim: true },
    postalCode: { type: String, trim: true },
})

//order
const orderSchema = new mongoose.Schema<IOrder>(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        orderDetails: {
            type: [orderItemSchema],
            required: true,
            validate: {
                validator: (items: IOrderPro[]) => items.length > 0,
                message: "Order must contain at least one product"
            }
        },
        paymentMethod: {
            type: String,
            enum: ["cod", "kashier"],
            required: true,
        },
        paymentStatus: {
            type: String,
            enum: ["pending", "paid", "failed", "refunded"],
            default: "pending",
        },
        orderStatus: {
            type: String,
            enum: ["pending", "confirmed", "shipped", "delivered"],
            default: "pending",
        },
        address: {
            type: addressSchema,
            required: true,
        },
        subTotal:{
            type: Number,
            required: true,
            min: 0
        },
        totalPrice: {
            type: Number,
            required: true,
            min: 0
        },
        shippingFee:{
            type:Number,
            required: true,
            min: 0,
            default: 0,
        },
        stockDeducted: {
            type: Boolean,
            default: false
        }
    },
    { timestamps: true }
)

if (process.env.NODE_ENV !== "production" && mongoose.models.Order) {
    delete mongoose.models.Order;
}

const Order = mongoose.models.Order || mongoose.model<IOrder>("Order", orderSchema);
export default Order