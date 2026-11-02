import { Iwishlist } from "@/app/types/types";
import mongoose from "mongoose";

const wishlistSchema=new mongoose.Schema<Iwishlist>({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        unique:true
    },
    products:{
        type:[mongoose.Schema.Types.ObjectId],
        ref:"Product"
    },
})

const Wishlist=mongoose.models.Wishlist || mongoose.model<Iwishlist>("Wishlist",wishlistSchema)
export default Wishlist