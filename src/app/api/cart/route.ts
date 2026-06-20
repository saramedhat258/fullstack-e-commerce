/* eslint-disable @typescript-eslint/no-unused-expressions */
/* eslint-disable @typescript-eslint/no-explicit-any */

import Cart from "@/models/Cart";
import { ConnectDB } from "@/lib/db";
import { auth } from "@/lib/auth";
import { requireUser } from "@/lib/utils";

export async function GET(req: Request) {
    const {error,session} = await requireUser();
    if (error) return error;
    
    const userid = session.user.id
    await ConnectDB()

    const userCart = await Cart.findOne({ userId: userid }).populate("products.productId")
    return Response.json(userCart)
}

export async function POST(req: Request) {
    const {error,session} = await requireUser();
    if (error) return error;
    
    const userid = session.user.id
    const { productId, quantity, price, size, color } = await req.json()
    await ConnectDB()

    const cart = await Cart.findOne({ userId: userid })
    if (!cart) {
        await Cart.create({
            userId: userid,
            products: [],
            totalPrice: 0,
            totalQuantity: 0
        })
    }
    const item = cart.products.find((p: any) => {
        p.productId.toString() === productId && p.price === price && p.color === color && p.size === size
    })
    if (item) {
        item.quantity += quantity
    } else {
        cart.products.push({ productId, quantity, price, size, color })
    }
    cart.totalQuantity += quantity
    cart.totalPrice += price * quantity
    await cart.save()
    return Response.json(cart)

}