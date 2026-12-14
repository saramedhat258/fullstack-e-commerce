"use client";

import { VariantOptions } from "@/app/types/types";

type CartData = {
    productId: string;
    quantity?: number;
    selectedOptions?: VariantOptions;
};

export async function handleAddToCart(data: CartData) {
    const res = await fetch("/api/cart", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            productId: data.productId,
            quantity: data.quantity ?? 1,
            selectedOptions: data.selectedOptions ?? {},
        }),
    });

    if (res.status === 401) {
        window.location.href = "/login";
        return null;
    }

    const result = await res.json();
    if (!res.ok) {
        throw new Error(result.error || "Failed to add product to cart");
    }
    return result;
}