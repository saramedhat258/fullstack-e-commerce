/* eslint-disable @typescript-eslint/no-explicit-any */
import { ConnectDB } from "@/lib/db";
import Wishlist from "@/models/Wishlist";

export async function getUserWishlist(userid: string) {
    await ConnectDB();
    //nested populate to get products + category.title 
    const wishlist = await Wishlist.findOne({ user: userid }).populate({
        path: "products",
        select: "title price thumbnail category comparePrice totalStock variants",
        populate: {
            path: "category",
            select: "title"
        }
    }).lean();
    return wishlist;
}

export async function toggleWishlist(userID: string, productId: string) {
    await ConnectDB();
    let wishlist = await Wishlist.findOne({ user: userID });
    if (!wishlist)
        wishlist = await Wishlist.create({ user: userID, products: [] })

    const index = wishlist.products.findIndex(
        (p: any) => p.toString() === productId
    )
    if (index >= 0) {
        wishlist.products.splice(index, 1) //if you find it delete it
    } else {
        wishlist.products.push(productId)  //if you not found it add it
    }

    await wishlist.save()
    return index
}
