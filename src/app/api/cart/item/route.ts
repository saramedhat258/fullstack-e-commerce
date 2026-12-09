import { requireUser } from "@/lib/utils";
import { deleteItem, editCartItem } from "@/services/cart.service";

export async function PATCH(req: Request) {
    const { error, session } = await requireUser();
    if (error) return error;
    const userid = session.user.id
    const { itemId,quantity } = await req.json()


    //db connection and logic
    try {
        const cartItem=await editCartItem(userid,itemId,quantity)
        return Response.json(cartItem)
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
        const cart = await deleteItem(userid,itemId)
        return Response.json(cart)

    } catch (error) {
        console.log("/DELETE api/cart/item error:", error)
        return Response.json({ error: "delete item cart failed" }, { status: 500 })
    }

}