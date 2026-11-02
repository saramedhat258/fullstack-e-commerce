/* eslint-disable @typescript-eslint/no-explicit-any */
import { ConnectDB } from "@/lib/db";
import { getUserWishlist, requireUser } from "@/lib/utils";
import Wishlist from "@/models/Wishlist";
import { NextResponse } from "next/server";

export async function GET() {
    const { session, error } = await requireUser()
    if (error) return error
    try {
        const wishlist=await getUserWishlist(session?.user?.id)
        return NextResponse.json({ data: wishlist ?? { products: [] } }, { status: 200 })
    } catch (e) {
        console.log("GET api/wishlist error:", e);
        return NextResponse.json({ error: "get wishlist failed" }, { status: 500 })
    }
}

//toggle

export async function POST(req: Request) {
    const { error, session } = await requireUser();
    if (error) return error

    try {
        await ConnectDB();
        const { productId } = await req.json()
        const userID = session.user.id
        let wishlist = await Wishlist.findOne({ user: userID });
        if (!wishlist)
            wishlist = await Wishlist.create({ user: userID, products: [] })

        const index = wishlist.products.findIndex(
            (p: any) => p.toString() === productId
        )
        if (index >= 0) {
            wishlist.products.splice(index, 1) //if you find it delete it
        } else {
            wishlist.products.push(productId)  //if you not found it add it
        }

        await wishlist.save()
        return NextResponse.json({ inWishlist: index < 0 }, { status: 200 })
    } catch (e) {
        console.log("POST api/wishlist error:", e);
        return NextResponse.json({ error: "toggle wishlist failed" }, { status: 500 })
    }
}