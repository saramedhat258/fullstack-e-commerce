import { IProduct, IVariant } from "@/app/types/types";
import mongoose from "mongoose";
import "@/models/Category";

const variantSchema = new mongoose.Schema<IVariant>({
    options: {
        type: Map,
        of: String,
        required: true,
    },
    stock: {
        type: Number,
        required: true,
        min: 0,
        default: 0,
    },
    images: {
        type: [String],
        default: [],
    },
});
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

// Keep totalStock aligned with variant stocks when variants are defined.
productSchema.pre("save", function () {
    if (this.variants && this.variants.length > 0) {
        this.totalStock = this.variants.reduce((sum, variant) => sum + (variant.stock ?? 0), 0);
    }
});

if (process.env.NODE_ENV !== "production" && mongoose.models.Product) {
    delete mongoose.models.Product;
}

const Product = mongoose.models.Product || mongoose.model<IProduct>("Product", productSchema);
export default Product
