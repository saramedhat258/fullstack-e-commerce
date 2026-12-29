"use client";
import { SerializedProduct } from "@/app/types/types";
import { handleAddToCart } from "@/lib/api/cart";
import { toggleWishlistItem } from "@/lib/api/wishlist";
import { useToast } from "@/lib/context/ToastContext";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

type ProductCardProps = {
    product: SerializedProduct;
    wishlist?: boolean | string[];
};

export default function ProductCard({ product, wishlist = false }: ProductCardProps) {
    const initialInWishlist = Array.isArray(wishlist)
        ? wishlist.includes(product._id)
        : Boolean(wishlist);

    const { showToast } = useToast()
    const [inWishlist, setInWishlist] = useState(initialInWishlist);
    const [isAdding, setIsAdding] = useState(false);
    const router = useRouter();

    const hasVariants = (product.variants?.length ?? 0) > 0;
    const isOutOfStock = product.totalStock <= 0;

    const toggleWishList = async (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        try {
            const result = await toggleWishlistItem(product._id);
            if (!result.redirected) {
                setInWishlist(result.inWishlist);
                showToast({
                    message: result.inWishlist
                        ? "Added to wishlist ♥"
                        : "Removed from wishlist",
                    type: "info",
                });
                router.refresh();
            }
        } catch (err) {
            console.error("Wishlist toggle error:", err);
        }
    };

    const onAddToCart = async (e: React.MouseEvent) => {
        if (isOutOfStock) {
            e.preventDefault();
            e.stopPropagation();
            return;
        }
        if (hasVariants) {
            // Let the parent <Link> navigate to the product details page to pick options
            return;
        }
        e.preventDefault();
        e.stopPropagation();
        if (isAdding) return;

        setIsAdding(true);
        try {
            await handleAddToCart({
                productId: product._id,
                quantity: 1,
            });
            showToast({
                    message:"Item added to cart",
                    type: "success",
                });
        } catch (err) {
            console.error("Add to cart error:", err);
        } finally {
            setIsAdding(false);
        }
    };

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
                {isOutOfStock && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-white text-sm font-semibold">
                        Out of Stock
                    </div>
                )}

                <button
                    type="button"
                    onClick={toggleWishList}
                    aria-label="Toggle wishlist"
                    className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center bg-white text-muted shadow-md cursor-pointer"
                >
                    {inWishlist ? "♥" : "♡"}
                </button>
            </div>

            {/* Info */}
            <div className="p-4 flex flex-col flex-1">
                {product.category?.title && (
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

                    {product.comparePrice !== undefined && product.comparePrice > product.price && (
                        <span className="text-sm line-through text-muted">
                            ${product.comparePrice.toFixed(2)}
                        </span>
                    )}
                </div>

                {/* Add to Cart / Select Options */}
                <button
                    type="button"
                    disabled={isOutOfStock || (!hasVariants && isAdding)}
                    onClick={onAddToCart}
                    className="w-full py-2 text-xs font-semibold rounded-xl bg-ink text-cream hover:bg-brand transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                    {isOutOfStock
                        ? "Out of Stock"
                        : hasVariants
                            ? "Select Options"
                            : isAdding
                                ? "Adding..."
                                : "Add to Cart"}
                </button>
            </div>
        </Link>
    );
}