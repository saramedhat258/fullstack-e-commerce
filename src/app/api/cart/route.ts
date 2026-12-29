import { requireUser } from "@/lib/utils";
import { addToCart, CartServiceError, getUserCart, resetCart } from "@/services/cart.service";

export async function GET() {
    const { error, session } = await requireUser();
    if (error) return error;
    const userid = session?.user?.id
    try {
        const userCart = await getUserCart(userid)
        return Response.json(userCart)
    } catch (error) {
        console.log("/GET api/cart error:", error)
        return Response.json({ error: "get cart failed" }, { status: 500 })
    }
}

export async function POST(req: Request) {
    const { error, session } = await requireUser();
    if (error) return error;

    const userid = session.user.id;

    try {
        const body = await req.json();
        const { productId, quantity, selectedOptions } = body ?? {};

        if (!productId || typeof productId !== "string") {
            return Response.json({ error: "productId is required" }, { status: 400 });
        }

        const cart = await addToCart({
            userid,
            productId,
            quantity: quantity ?? 1,
            selectedOptions: selectedOptions ?? {},
        });
        return Response.json(cart);
    } catch (error) {
        if (error instanceof CartServiceError) {
            return Response.json({ error: error.message }, { status: error.status });
        }
        console.log("/POST api/cart error:", error);
        return Response.json({ error: "create cart failed" }, { status: 500 });
    }
}

export async function DELETE() {
    const { error, session } = await requireUser();
    if (error) return error;
    const userid = session.user.id;
    try {
        const cart = await resetCart(userid);
        return Response.json(cart);
    } catch (error) {
        if (error instanceof CartServiceError) {
            return Response.json({ error: error.message }, { status: error.status });
        }
        console.log("/DELETE api/cart error:", error);
        return Response.json({ error: "reset cart failed" }, { status: 500 });
    }
}
