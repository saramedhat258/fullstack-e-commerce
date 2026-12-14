"use client";

export type ToggleWishlistResult = {
    inWishlist: boolean;
    redirected?: boolean;
};

export async function toggleWishlistItem(
    productId: string
): Promise<ToggleWishlistResult> {
    const res = await fetch("/api/wishlist", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ productId }),
    });

    if (res.status === 401) {
        window.location.href = "/login";
        return { inWishlist: false, redirected: true };
    }

    const result = await res.json();
    if (!res.ok) {
        throw new Error(result.error || "Failed to update wishlist");
    }

    return { inWishlist: Boolean(result.inWishlist) };
}
