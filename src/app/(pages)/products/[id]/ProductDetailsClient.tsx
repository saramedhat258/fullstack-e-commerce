"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import Image from "next/image"
import Link from "next/link"
import { useEffect, useLayoutEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useToast } from "@/lib/hooks/useToast";
import { Toast } from "@/app/components/ui";

type productProps = {
    product: any,
    discount: number,
    id: string
}
function ProductDetailsClient({ product, discount, id }: productProps) {
    const { data: session } = useSession();
    const [inWishlist, setInWishlist] = useState(false)
    /* const { toast, showToast, hideToast } = useToast() */
    useLayoutEffect(() => {
        if (!session) return;
        fetch(`/api/wishlist`)
            .then(data => data.json())
            .then(res => {
                if (res && res.data) {
                    const ids: string[] = (res.data.products || []).map((p: { _id: string } | string) =>
                        typeof p === "string" ? p : p._id
                    )
                    setInWishlist(ids.includes(String(id)))
                }
            })
            .catch(err => console.error("Error fetching wishlist:", err))
    }, [session, id])

    //toggle wishlist
    const toggleWishlist = async (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (!session) {
            window.location.href = "/login"
            return;
        }
        const wishlist = await fetch(`/api/wishlist`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ productId: id }),
        })
        const data = await wishlist.json()
        setInWishlist(data.inWishlist)
        /* showToast(data.inWishlist ? "Added to wishlist ♥" : "Removed from wishlist", "info"); */

    }
    return (
        <>
        {/* {toast&& <Toast message={toast.message} type={toast.type} onClose={hideToast}/>} */}
            <div className="max-w-7xl w-full mx-auto px-6 py-10">
                {/* Breadcrumb */}
                <div className="text-sm text-muted mb-6">
                    <Link href="/">Home</Link> /{" "}
                    <Link href="/products">Products</Link> /{" "}
                    <span className="text-ink">{product.title}</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {/* Images */}
                    <div>
                        <div className="relative w-full h-96 bg-gray-100 rounded-2xl overflow-hidden">
                            <Image
                                src={product.images[0]}
                                alt={product.title}
                                fill
                                className="object-cover"
                            />
                        </div>

                        {/* Thumbnails */}
                        <div className="flex gap-3 mt-4">
                            {product.images.map((img: any, i: any) => (
                                <div
                                    key={i}
                                    className="relative w-20 h-20 rounded-xl overflow-hidden border border-border"
                                >
                                    <Image
                                        src={img}
                                        alt="thumb"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Info */}
                    <div className="flex flex-col">
                        {product.category && (
                            <p className="text-xs text-muted uppercase mb-2">
                                {product.category?.title}
                            </p>
                        )}

                        <h1 className="text-2xl font-bold text-ink mb-3">
                            {product.title}
                        </h1>

                        {/* Rating */}
                        <div className="flex items-center gap-2 mb-4 text-yellow-500">
                            ⭐⭐⭐⭐☆
                            <span className="text-sm text-muted">
                                reviews
                            </span>
                        </div>

                        {/* Price */}
                        <div className="flex items-center gap-3 mb-4">
                            <span className="text-2xl font-black text-brand">
                                ${product.price.toFixed(2)}
                            </span>

                            {product?.comparePrice > product.price && (
                                <span className="line-through text-muted">
                                    ${product?.comparePrice?.toFixed(2)}
                                </span>
                            )}

                            {discount > 0 && (
                                <span className="text-sm bg-brand text-white px-2 py-1 rounded-lg">
                                    -{discount}%
                                </span>
                            )}
                        </div>

                        {/* Description */}
                        <p className="text-muted text-sm leading-relaxed mb-6">
                            {product.desc}
                        </p>

                        {/* Quantity (UI only) */}
                        <div className="flex items-center gap-3 mb-6">
                            <button className="w-8 h-8 border rounded-lg">-</button>
                            <span className="px-4">1</span>
                            <button className="w-8 h-8 border rounded-lg">+</button>
                        </div>

                        {/* Buttons */}
                        <div className="flex gap-3">
                            <button className="flex-1 py-3 rounded-xl bg-ink text-cream font-semibold hover:bg-brand transition">
                                Add to Cart
                            </button>

                            <button onClick={toggleWishlist} className="w-12 h-12 rounded-xl border border-border flex items-center justify-center text-muted hover:text-brand">
                                {inWishlist ? "♥" : "♡"}
                            </button>
                        </div>

                        {/* Stock */}
                        <p className="text-sm text-muted mt-4">
                            {product.totalStock > 0
                                ? `${product.totalStock} items in stock`
                                : "Out of stock"}
                        </p>
                    </div>
                </div>
            </div>
        </>

    )
}

export default ProductDetailsClient