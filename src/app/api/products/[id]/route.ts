/* eslint-disable @typescript-eslint/no-explicit-any */

import { ConnectDB } from "@/lib/db";
import { requireAdmin } from "@/lib/utils";
import Product from "@/models/Product";
import Category from "@/models/Category";
import mongoose from "mongoose";
import Cart from "@/models/Cart";
import Wishlist from "@/models/Wishlist";

type RouteParams = {
    params: Promise<{ id: string }>
}

export async function GET(req: Request, { params }: RouteParams) {
    const { id } = await params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return Response.json(null, { status: 404 });
    }
    await ConnectDB()
    const product = await Product.findById(id).populate("category")
    if (!product) {
        return Response.json(null, { status: 404 });
    }
    return Response.json(product)
}

//require admin
export async function PATCH(req: Request, { params }: RouteParams) {
    const { error } = await requireAdmin();
    if (error) return error;

    const { id } = await params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return Response.json({ error: "Invalid product ID" }, { status: 400 });
    }
    const body = await req.json()
    await ConnectDB()
    const updatedProduct = await Product.findByIdAndUpdate(id, body, { new: true })
    return Response.json(updatedProduct)
}

/* i need to handle the case if product deleted and it is in users cart (delete it or make it not-found) */
export async function DELETE(req: Request, { params }: RouteParams) {
    const { error } = await requireAdmin();
    if (error) return error;

    const { id } = await params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return Response.json({ error: "Invalid product ID" }, { status: 400 });
    }
    await ConnectDB()
    await Product.findByIdAndDelete(id)

    //find product in cart delete it and recalculate quantity and total price
    const carts = await Cart.find({ "products.productId": id });
    for (const cart of carts) {
        cart.products = cart.products.filter((item: any) => item.productId.toString() !== id)
        cart.totalQuantity = cart.products.reduce((total: number, item: any) => total + item.quantity, 0)
        cart.totalPrice = cart.products.reduce((total: number, item: any) => total + item.price * item.quantity, 0)
        await cart.save()
    }
    //find product in wishlist and delete it 
    const wishlists = await Wishlist.find({});
    for (const wishlist of wishlists){
        wishlist.products=wishlist.products.filter((prodID:any)=>prodID.toString()!==id)
        await wishlist.save()
    }

    return Response.json({ success: true })
}