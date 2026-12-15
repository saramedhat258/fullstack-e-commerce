import { requireUser } from "@/lib/utils";
import { CartServiceError, deleteCartItem, editCartItem } from "@/services/cart.service";

export async function PATCH(req: Request) {
    const { error, session } = await requireUser();
    if (error) return error;
    const userid = session.user.id
    try {
        const { itemId, quantity } = await req.json();
        if (typeof itemId !== "string" || !itemId) {
            return Response.json({ error: "itemId is required" }, { status: 400 });
        }

        const cart = await editCartItem(userid, itemId, quantity);
        return Response.json(cart);
    } catch (error) {
        if (error instanceof CartServiceError) {
            return Response.json({ error: error.message }, { status: error.status });
        }
        console.log("/PATCH api/cart/item error:", error);
        return Response.json({ error: "update item cart failed" }, { status: 500 });
    }
}

export async function DELETE(req: Request,{ params }: { params: Promise<{ itemId: string }>}) {
    const { error, session } = await requireUser();
    if (error) return error;
    const userid = session?.user.id
    const { itemId } = await params

    //db connection and logic
    try {
        const cart = await deleteCartItem(userid,itemId)
        return Response.json(cart)

    } catch (error) {
        console.log("/DELETE api/cart/item error:", error)
        return Response.json({ error: "delete item cart failed" }, { status: 500 })
    }

}
