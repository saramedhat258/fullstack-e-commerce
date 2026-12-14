/* eslint-disable @typescript-eslint/no-explicit-any */
import { ConnectDB } from "@/lib/db";
import { requireUser } from "@/lib/utils";
import Wishlist from "@/models/Wishlist";
import { getUserWishlist, toggleWishlist } from "@/services/wishlist.service";

export async function GET() {
    const { session, error } = await requireUser()
    if (error) return error
    try {
        const wishlist = await getUserWishlist(session?.user?.id)
        return Response.json({ data: wishlist ?? { products: [] } }, { status: 200 })
    } catch (e) {
        console.log("GET api/wishlist error:", e);
        return Response.json({ error: "get wishlist failed" }, { status: 500 })
    }
}

//toggle

export async function POST(req: Request) {
    const { error, session } = await requireUser();
    if (error) return error

    try {
        const { productId } = await req.json()
        const userID = session.user.id
        const index = await toggleWishlist(userID, productId)
        return Response.json({ inWishlist: index < 0 }, { status: 200 })
    } catch (e) {
        console.log("POST api/wishlist error:", e);
        return Response.json({ error: "toggle wishlist failed" }, { status: 500 })
    }
}