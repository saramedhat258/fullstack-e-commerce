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
    country: String,
    phone: String,
    city: String,
    street: String,
    building: String,
    postalCode: String,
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
        },
        paymentMethod: {
            type: String,
            enum: ["cash", "card", "paypal"],
            required: true,
        },
        status: {
            type: String,
            enum: ["pending", "paid", "shipped", "delivered"],
            default: "pending",
        },
        address: addressSchema,
        totalPrice: {
            type: Number,
            required: true,
            min: 0
        },
    },
    { timestamps: true }
)

const Order = mongoose.models.Order || mongoose.model<IOrder>("Order", orderSchema);
export default Order