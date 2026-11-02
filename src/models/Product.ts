import { IProduct, IVariant } from "@/app/types/types";
import mongoose from "mongoose";
import "@/models/Category";

const variantSchema=new mongoose.Schema<IVariant>({
    size: String, 
    color: String, 
    stock: Number
})
const productSchema = new mongoose.Schema<IProduct>(
    {
        title: {
            type: String,
            required: true,
            trim:true
        },
        desc: {
            type: String,
            required: true,
        },
        price: {
            type: Number,
            required: true,
        },
        comparePrice:Number,
        //ref from another collection
        category: {
            type: mongoose.Schema.Types.ObjectId ,
            ref:'Category',
            required: true,
        },
        totalStock: {
            type: Number,
            required: true,
        },
        variants:[variantSchema],
        thumbnail: String,
        images: {
            type: [String],
            required: true,
        },
        isActive: {
            type: Boolean,
            default: true,
        },

    },
    { timestamps: true }
)

const Product = mongoose.models.Product || mongoose.model<IProduct>("Product", productSchema);
export default Product
