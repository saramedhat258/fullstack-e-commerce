/* eslint-disable @typescript-eslint/no-explicit-any */
import Cart from "@/models/Cart";
import { ConnectDB } from "@/lib/db";
import { requireUser } from "@/lib/utils";

export async function PATCH(req: Request) {
    const { error, session } = await requireUser();
    if (error) return error;
    const userid = session.user.id
    const { itemId, quantity } = await req.json()

    //db connection and logic
    try {
        await ConnectDB()
        const cart = await Cart.findOne({ userId: userid })
        if (!cart) {
            return Response.json(
                { error: "Cart not found" },
                { status: 404 }
            );
        }
        const item = cart.products.find(
            (item: any) => item._id.toString() === itemId
        );
        if (!item) {
            return Response.json(
                { error: "Item not found" },
                { status: 404 }
            );
        }
        if (item) item.quantity = quantity
        await cart.save()
        return Response.json(cart)
    } catch (error) {
        console.log("/PATCH api/cart/item error:", error)
        return Response.json({ error: "update item cart failed" }, { status: 500 })
    }
}

export async function DELETE(req: Request) {
    const { error, session } = await requireUser();
    if (error) return error;
    const userid = session.user.id
    const { itemId } = await req.json()

    //db connection and logic
    try {
        await ConnectDB()
        const cart = await Cart.findOne({ userId: userid })
        if (!cart) {
            return Response.json(
                { error: "Cart not found" },
                { status: 404 }
            );
        }
        cart.products = cart.products.filter((p: any) => p._id.toString() !== itemId)
        await cart.save()
        return Response.json(cart)

    } catch (error) {
        console.log("/DELETE api/cart/item error:", error)
        return Response.json({ error: "delete item cart failed" }, { status: 500 })
    }

}