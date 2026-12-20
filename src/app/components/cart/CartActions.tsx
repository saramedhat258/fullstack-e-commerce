"use client";
import DeleteBtn from "./DeleteBtn";
import QuantityControl from "./QuantityControl";
import { useState } from "react";

function CartActions({ qty, itemId, price, children }: { qty: number, itemId: string, price: number, children: React.ReactNode }) {
    const [error, setError] = useState("")
    return (
        <>
            {children}
            <div className="flex w-full min-[550px]:w-40 justify-between min-[550px]:justify-center items-center min-[550px]:flex-col min-[550px]:gap-3">
                {/* Quantity Controls */}
                <QuantityControl setError={setError} error={error} qty={qty} itemId={itemId} />
                {/* Price + Delete */}
                <div className="flex items-center gap-7">
                    {/* Desktop Price */}
                    <p className="hidden min-[550px]:block font-bold text-ink">
                        ${(price * qty).toFixed(2)}
                    </p>
                    {/* Delete Button */}
                    <DeleteBtn itemId={itemId} />
                </div>
            </div>
            {error && (
                <p className="text-red-500 text-xs w-full">
                    {error}
                </p>
            )}
        </>

    )
}

export default CartActions