/* eslint-disable @typescript-eslint/no-explicit-any */

import Cart from "@/models/Cart";
import { ConnectDB } from "@/lib/db";
import { requireUser } from "@/lib/utils";
import Product from "@/models/Product";

export async function GET() {
    const { error, session } = await requireUser();
    if (error) return error;
    const userid = session?.user?.id
    try {
        await ConnectDB()
        const userCart = await Cart.findOne({ userId: userid }).populate("products.productId")
        return Response.json(userCart)
    } catch (error) {
        console.log("/GET api/cart error:", error)
        return Response.json({ error: "get cart failed" }, { status: 500 })
    }
}

export async function POST(req: Request) {
    const { error, session } = await requireUser();
    if (error) return error;

    const userid = session.user.id
    const { productId, quantity, size, color } = await req.json()

    try {
        await ConnectDB()
        let cart = await Cart.findOne({ userId: userid })
        if (!cart) {
            cart = await Cart.create({
                userId: userid,
                products: [],
                totalPrice: 0,
                totalQuantity: 0
            })
        }
        // Don't trust: const { price } = await req.json()
        const product = await Product.findById(productId).select("price")
        const price = product.price  // always use the real price from DB

        const item = cart.products.find((p: any) =>
            p.productId.toString() === productId && p.price === price && p.color === color && p.size === size
        )
        if (item) {
            item.quantity += quantity
        } else {
            cart.products.push({ productId, quantity, price, size, color })
        }
        //to recalc total price and quantity
        await cart.save()
        return Response.json(cart)
    } catch (error) {
        console.log("/POST api/cart error:", error)
        return Response.json({ error: "create cart failed" }, { status: 500 })
    }
}