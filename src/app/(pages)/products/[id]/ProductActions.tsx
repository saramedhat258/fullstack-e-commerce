"use client";

import VariantSelector from "@/app/components/shop/VariantSelector";
import { Toast } from "@/app/components/ui";
import { SerializedProduct } from "@/app/types/types";
import { handleAddToCart } from "@/lib/api/cart";
import { toggleWishlistItem } from "@/lib/api/wishlist";
import { useProductVariants } from "@/lib/hooks/useProductVariants";
import { useToast } from "@/lib/hooks/useToast";
import Image from "next/image";
import React, { useState } from "react";

type ProductActionsProps = {
    product: SerializedProduct;
    initialInWishlist: boolean;
    children: React.ReactNode;
};

export default function ProductActions({
    product,
    initialInWishlist,
    children,
}: ProductActionsProps) {
    const [inWishlist, setInWishlist] = useState(initialInWishlist);
    const [quantity, setQuantity] = useState(1);
    const [manualImage, setManualImage] = useState<string | null>(null);  //لما نختار صورة من صور فارينت معين 
    const [isAdding, setIsAdding] = useState(false);
    const [isTogglingWishlist, setIsTogglingWishlist] = useState(false);
    const { toast, showToast, hideToast } = useToast();

    const {
        optionGroups,
        selectedOptions,
        selectOption,
        isOptionAvailable,
        getOptionStock,
        activeVariantImages,
        availableStock,
        hasVariants,
        canAddToCart,
    } = useProductVariants(product);

    const handleSelectOption = (optionName: string, value: string) => {
        setManualImage(null);
        selectOption(optionName, value);
    };

    const galleryImages =
        activeVariantImages.length > 0 ? activeVariantImages : product.images;   //صور الفارينت المختار لو ملوش صور بنستخدم الصور بتاعت البرودكت
    const defaultImage =
        galleryImages[0] || product.thumbnail || "/placeholder.png";  // في حالة ان مفيش صوره للفارينت
    const displayedImage = manualImage ?? defaultImage;

    const maxQuantity = Math.max(1, availableStock);
    const effectiveQuantity = Math.min(quantity, maxQuantity);  //عشان لو غيرنا الفارينت لفارينت اقل ف الكمية

    const onAddToCart = async () => {
        if (!canAddToCart || isAdding) return;

        setIsAdding(true);
        try {
            const result = await handleAddToCart({
                productId: product._id,
                quantity: effectiveQuantity,
                selectedOptions: hasVariants ? selectedOptions : {},
            });
            if (result) {
                showToast({ message: "Added to cart", type: "success" });
            }
        } catch (err) {
            const message =
                err instanceof Error ? err.message : "Failed to add product to cart";
            showToast({ message, type: "error" });
        } finally {
            setIsAdding(false);
        }
    };

    const onToggleWishlist = async () => {
        if (isTogglingWishlist) return;

        setIsTogglingWishlist(true);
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
            }
        } catch (err) {
            const message =
                err instanceof Error ? err.message : "Failed to update wishlist";
            showToast({ message, type: "error" });
        } finally {
            setIsTogglingWishlist(false);
        }
    };

    const stockLabel =
        product.totalStock > 0
            ? `${product.totalStock} items in stock`
            : "Out of stock";

    return (
        <>
            {toast && (
                <Toast
                    message={toast.message}
                    type={toast.type}
                    onClose={hideToast}
                />
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {/* Images */}
                <div>
                    <div className="relative w-full h-96 bg-gray-100 rounded-2xl overflow-hidden">
                        <Image
                            src={displayedImage}
                            alt={product.title}
                            fill
                            className="object-cover"
                        />
                    </div>

                    {/* Thumbnails */}
                    {galleryImages.length > 1 && (
                        <div className="flex flex-wrap gap-3 mt-4">
                            {galleryImages.map((img, i) => {
                                const isActive = displayedImage === img;
                                return (
                                    <button
                                        key={`${img}-${i}`}
                                        type="button"
                                        onClick={() => setManualImage(img)}
                                        className={`relative w-20 h-20 rounded-xl overflow-hidden border transition-colors cursor-pointer ${
                                            isActive
                                                ? "border-brand ring-2 ring-brand/30"
                                                : "border-border hover:border-ink"
                                        }`}
                                    >
                                        <Image
                                            src={img}
                                            alt={`${product.title} thumbnail ${i + 1}`}
                                            fill
                                            className="object-cover"
                                        />
                                    </button>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* Info (Server-rendered children) + Interactive Actions */}
                <div className="flex flex-col">
                    {children}

                    {/* Dynamic Variant Options */}
                    <VariantSelector
                        optionGroups={optionGroups}
                        selectedOptions={selectedOptions}
                        onSelect={handleSelectOption}
                        isOptionAvailable={isOptionAvailable}
                        getOptionStock={getOptionStock}
                    />

                    {/* Quantity */}
                    <div className="flex items-center gap-3 mb-6">
                        <button
                            type="button"
                            disabled={effectiveQuantity <= 1 || !canAddToCart}
                            onClick={() =>
                                setQuantity(Math.max(1, effectiveQuantity - 1))
                            }
                            className="w-8 h-8 border border-border rounded-lg flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                        >
                            -
                        </button>
                        <span className="px-4 font-semibold">{effectiveQuantity}</span>
                        <button
                            type="button"
                            disabled={!canAddToCart || effectiveQuantity >= availableStock}
                            onClick={() =>
                                setQuantity(
                                    Math.min(availableStock, effectiveQuantity + 1)
                                )
                            }
                            className="w-8 h-8 border border-border rounded-lg flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                        >
                            +
                        </button>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3">
                        <button
                            type="button"
                            disabled={!canAddToCart || isAdding}
                            onClick={onAddToCart}
                            className="flex-1 py-3 rounded-xl bg-ink text-cream font-semibold hover:bg-brand transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                        >
                            {isAdding ? "Adding..." : "Add to Cart"}
                        </button>

                        <button
                            type="button"
                            disabled={isTogglingWishlist}
                            onClick={onToggleWishlist}
                            aria-label="Toggle wishlist"
                            className="w-12 h-12 rounded-xl border border-border flex items-center justify-center text-muted hover:text-brand transition cursor-pointer disabled:opacity-50"
                        >
                            {inWishlist ? "♥" : "♡"}
                        </button>
                    </div>

                    {/* Stock */}
                    <p className="text-sm text-muted mt-4">{stockLabel}</p>
                </div>
            </div>
        </>
    );
}
