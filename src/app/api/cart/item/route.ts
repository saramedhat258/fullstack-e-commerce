/* eslint-disable @typescript-eslint/no-explicit-any */
import Cart from "@/models/Cart";
import { auth } from "@/lib/auth";
import { ConnectDB } from "@/lib/db";
import { requireUser } from "@/lib/utils";

export async function PATCH(req: Request) {
    const { error, session } = await requireUser();
    if (error) return error;

    const userid = session.user.id
    const { productId, quantity } = await req.json()
    await ConnectDB()

    const cart = await Cart.findOne({ userId: userid })
    const item = cart.products.find((p: any) => p.productId === productId)
    if (item) item.quantity += quantity

    cart.totalQuantity.reduce((o: number, i: any) => o + i.quantity, 0)
    cart.totalPrice.reduce((o: number, i: any) => o + i.price * i.quantity, 0)

    await cart.save()
    return Response.json(cart)

}

export async function DELETE(req: Request) {
    const { error, session } = await requireUser();
    if (error) return error;

    const userid = session.user.id
    const { productId } = await req.json()
    await ConnectDB()

    const cart = await Cart.findOne({ userId: userid })
    cart.products = cart.products.filter((p: any) => p.productId.toString() !== productId)

    cart.totalQuantity.reduce((o: number, i: any) => o + i.quantity, 0)
    cart.totalPrice.reduce((o: number, i: any) => o + i.price * i.quantity, 0)

    await cart.save()
    return Response.json(cart)

}