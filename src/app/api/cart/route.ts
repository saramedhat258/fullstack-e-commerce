import { requireUser } from "@/lib/utils";
import { addToCart, getUserCart } from "@/services/cart.service";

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

    const userid = session.user.id
    const { productId, quantity, size, color } = await req.json()

    try {
        const cart = await addToCart({ userid, productId, quantity, size, color })
        return Response.json(cart)
    } catch (error) {
        console.log("/POST api/cart error:", error)
        return Response.json({ error: "create cart failed" }, { status: 500 })
    }
}
