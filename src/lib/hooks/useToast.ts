import { useCallback, useState } from "react";

export type ToastType = "success" | "error" | "info";

export type ToastState = {
    message: string;
    type: ToastType;
};

export function useToast() {
    const [toast, setToast] = useState<ToastState | null>(null);

    const showToast = useCallback(
        ({ message, type = "success" }: { message: string; type?: ToastType }) => {
            setToast({ message, type });
            setTimeout(() => setToast(null), 4000);
        },
        []
    );

    const hideToast = useCallback(() => {
        setToast(null);
    }, []);

    return { toast, showToast, hideToast };
}
