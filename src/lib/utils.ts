/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import crypto from "crypto"
import { authOptions } from "./auth";
import { ConnectDB } from "./db";
import Wishlist from "@/models/Wishlist";
import { redirect } from "next/navigation";

export async function requireUser() {
    const session = await getSession();
    if (!session || !session.user)
        return { error: NextResponse.json({ error: "Unauthorized" }, { status: 401 }), session: null };
    return { error: null, session };
}

export async function requireAdmin() {
    const { error, session } = await requireUser();
    console.log(session?.user)
    if (error || session?.user?.role !== "admin")
        return { error: NextResponse.json({ error: "Forbidden" }, { status: 403 }), session: null };
    return { error: null, session };
}

/////////////////////////////////////////////////////////

export function generateToken(): string {
    return crypto.randomBytes(32).toString("hex")
}

export async function getSession() {
    return getServerSession(authOptions)
}

////////////////////////////////////////////////////////

export async function getUserWishlist(userid: string) {

    await ConnectDB();
    //nested populate to get products + category.title 
    const wishlist = await Wishlist.findOne({ user: userid }).populate({
        path: "products",
        select: "title price thumbnail category comparePrice",
        populate: {
            path: "category",
            select: "title"
        }
    }).lean();
    return wishlist;
}

////////////////////////////////////////////////////////

export function serializeProduct(product: any) {
    return {
        _id: product._id.toHexString(),

        title: product.title,
        desc: product.desc,
        price: product.price,
        comparePrice: product.comparePrice,
        thumbnail: product.thumbnail,
        totalStock: product.totalStock,

        images: product.images,
        variants: product.variants?.map((v: any) => ({
            size: v.size,
            color: v.color,
            stock: v.stock,
        })),

        category: product.category
            ? {
                _id: product.category._id.toHexString(),
                title: product.category.title,
            }
            : null,
    };
}