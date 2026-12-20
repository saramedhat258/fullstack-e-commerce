"use client";

import { useToast } from "@/lib/context/ToastContext";
import { useRouter } from "next/navigation";

function ResetBtn() {
    const router = useRouter()
    const {showToast} = useToast()

    const handleReset = async () => {
        try {
            const response = await fetch(`/api/cart`, {
                method: "DELETE"
            });
            const data = await response.json()
            if (!response.ok)
                throw new Error(data.message)
        } catch (error) {
            console.log(error)
        } finally {
            showToast({ message: "Cart is empty now", type: "success" });
            router.refresh()
        }
    }
    return (
        <button className=' text-brand font-bold underline cursor-pointer' onClick={handleReset}>Reset</button>
    )
}

export default ResetBtn