import { ICategory } from "@/app/types/types";
import mongoose from "mongoose";

const categorySchema = new mongoose.Schema<ICategory>(
    {
        title: {
            type: String,
            required: true,
            unique: true,
            trim: true,
        },
    },
    { timestamps: true }
)

const Category = mongoose.models.Category || mongoose.model<ICategory>("Category", categorySchema);
export default Category