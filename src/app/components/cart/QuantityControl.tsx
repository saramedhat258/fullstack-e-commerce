"use client"
import { useRouter } from "next/navigation";
import { Dispatch, SetStateAction, useState } from "react";

function QuantityControl({ setError, error, qty, itemId }: { setError: Dispatch<SetStateAction<string>>, error: string, qty: number, itemId: string }) {
    const [updating, setUpdating] = useState(false)
    const router = useRouter()

    const handleQty = async (newQty: number) => {
        if (updating) return;
        setUpdating(true)
        setError("")
        try {
            const res = await fetch(`/api/cart/${itemId}`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    itemId,
                    quantity: newQty
                })
            });

            const data = await res.json()
            if (!res.ok)
                throw new Error(data.error || "Failed to update cart")
            router.refresh()

        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "Something went wrong"
            )
        } finally {
            setUpdating(false)
        }
    }
    return (
        <>
            <div className="flex items-center gap-2 border border-border rounded-xl p-0.5">
                <button
                    onClick={() => handleQty(qty - 1)}
                    disabled={updating}
                    className="cursor-pointer w-7 h-7 flex items-center justify-center hover:bg-cream rounded-lg transition-colors font-bold text-sm">
                    −
                </button>
                <span className="w-6 text-center text-sm font-bold">
                    {qty}
                </span>
                <button
                    onClick={() => handleQty(qty + 1)}
                    disabled={updating || (error ? true:false)}
                    className="cursor-pointer w-7 h-7 flex items-center justify-center hover:bg-cream rounded-lg transition-colors font-bold text-sm">
                    +
                </button>
            </div>

        </>
    )
}

export default QuantityControl