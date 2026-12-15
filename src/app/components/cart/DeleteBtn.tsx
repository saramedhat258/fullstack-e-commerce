"use client";

import { useToast } from "@/lib/context/ToastContext";
import { useRouter } from "next/navigation";
import { useState } from "react";

function DeleteBtn({ itemId }: { itemId: string }) {
    const router = useRouter()
    const [isDeleting, setIsDeleting] = useState(false)
    const { showToast } = useToast();
    const handledelete = async () => {
        if (isDeleting) return;
        setIsDeleting(true);
        try {
            const response = await fetch(`/api/cart/${itemId}`, {
                method: "DELETE"
            });

            const data = await response.json()
            if (!response.ok)
                throw new Error(data.message)
            router.refresh()
            
        } catch (error) {
            console.log(error)
        } finally {
            showToast({ message: "Removed from cart", type: "success" });
            setIsDeleting(false)
        }
    }
    return (
        <>
            <button className="text-red-500 hover:text-red-700 cursor-pointer" disabled={isDeleting} onClick={handledelete}>
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path d="M10 11v6" />
                    <path d="M14 11v6" />
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
                    <path d="M3 6h18" />
                    <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                </svg>
            </button>
        </>

    )
}

export default DeleteBtn