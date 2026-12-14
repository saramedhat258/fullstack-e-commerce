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

function serializeVariantOptions(options: unknown): Record<string, string> {
    if (!options) return {};
    if (options instanceof Map) {
        return Object.fromEntries(
            Array.from(options.entries()).map(([k, v]) => [String(k), String(v)])
        );
    }
    if (typeof options === "object") {
        return Object.fromEntries(
            Object.entries(options as Record<string, unknown>).map(([k, v]) => [k, String(v)])
        );
    }
    return {};
}

export function serializeProduct(product: any) {
    const serializedVariants = product.variants?.map((v: any) => {
        const variantImages = Array.isArray(v.images)
            ? v.images.map(String).filter(Boolean)
            : v.image
              ? [String(v.image)]
              : [];

        return {
            ...(v._id ? { _id: String(v._id) } : {}),
            options: serializeVariantOptions(v.options),
            stock: Number(v.stock ?? 0),
            ...(variantImages.length > 0 ? { images: variantImages } : {}),
        };
    });

    const computedTotalStock =
        serializedVariants && serializedVariants.length > 0
            ? serializedVariants.reduce(
                  (sum: number, v: { stock: number }) => sum + v.stock,
                  0
              )
            : Number(product.totalStock ?? 0);

    return {
        _id: String(product._id),

        title: product.title,
        desc: product.desc,
        price: product.price,
        comparePrice: product.comparePrice,
        thumbnail: product.thumbnail,
        totalStock: computedTotalStock,

        images: product.images,
        variants: serializedVariants,

        category: product.category
            ? {
                _id: String(product.category._id),
                title: product.category.title,
            }
            : null,
    };
}