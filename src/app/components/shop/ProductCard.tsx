/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import Link from "next/link";
import Image from "next/image";
import React, { useEffect, useLayoutEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { IProduct } from "@/app/types/types";
import { useRouter } from "next/navigation";

type prodProps = {
    product: IProduct
}
export default function ProductCard({ product, wishlist = false }: any) {
    console.log(wishlist)
    console.log(product)
    const { data: session } = useSession()
    const [inWishlist, setInWishlist] = useState(wishlist)
    const router = useRouter()

    const toggleWishList = async (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation()
        if (!session) {
            window.location.href = "/login"
            return;
        }
        const result = await fetch(`/api/wishlist`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ productId: product.id || product._id }),
        })
        const data = await result.json()
        setInWishlist(data.inWishlist)
        router.refresh()
    }

    const discountPct =
        product.comparePrice && product.comparePrice > product.price
            ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)
            : 0;

    return (
        <Link
            href={`/products/${product._id}`}
            className="group card overflow-hidden flex flex-col hover:shadow-lg transition-shadow duration-300 bg-white rounded-2xl"
        >
            {/* Image */}
            <div className="relative h-56 bg-gray-50 overflow-hidden">
                <Image
                    src={product.thumbnail || "/placeholder.png"}
                    alt={product.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Discount */}
                {discountPct > 0 && (
                    <span className="absolute top-3 left-3 bg-brand text-white text-xs px-2 py-1 rounded-lg">
                        -{discountPct}%
                    </span>
                )}

                {/* Out of stock */}
                {product.totalStock === 0 && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-white text-sm font-semibold">
                        Out of Stock
                    </div>
                )}


                <button onClick={toggleWishList} className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center bg-white text-muted shadow-md">
                    {inWishlist ? "♥" : "♡"}

                </button>
            </div>

            {/* Info */}
            <div className="p-4 flex flex-col flex-1">
                {product.category.title && (
                    <p className="text-xs text-muted font-medium uppercase tracking-wider mb-1">
                        {product.category.title}
                    </p>
                )}

                <h3 className="text-sm font-semibold text-ink leading-snug mb-2 line-clamp-2 flex-1">
                    {product.title}
                </h3>

                {/* Price */}
                <div className="flex items-center gap-2 mb-3">
                    <span className="text-lg font-black text-brand">
                        ${product.price.toFixed(2)}
                    </span>

                    {product.comparePrice && product.comparePrice > product.price && (
                        <span className="text-sm line-through text-muted">
                            ${product.comparePrice.toFixed(2)}
                        </span>
                    )}
                </div>

                {/* Button (UI only) */}
                <button
                    className="w-full py-2 text-xs font-semibold rounded-xl bg-ink text-cream hover:bg-brand transition-colors"
                >
                    Add to Cart
                </button>
            </div>
        </Link>
    );
}