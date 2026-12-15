"use client";
import { createContext, useContext, useState } from "react";
import { Toast } from "@/app/components/ui";

type ToastType = "success" | "error" | "info";

type ToastData = {
    message: string;
    type: ToastType;
};

type ToastContextType = {
    showToast: (toast: ToastData) => void;
    hideToast: () => void;
};

const ToastContext = createContext<ToastContextType | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
    const [toast, setToast] = useState<ToastData | null>(null);

    const showToast = (toastData: ToastData) => {
        setToast(toastData);
        setTimeout(() => setToast(null), 4000);
    };

    const hideToast = () => {
        setToast(null);
    };

    return (
        <ToastContext.Provider value={{ showToast, hideToast }}>
            {children}

            {toast && (
                <Toast
                    message={toast.message}
                    type={toast.type}
                    onClose={hideToast}
                />
            )}
        </ToastContext.Provider>
    );
}

export function useToast() {
    const context = useContext(ToastContext);

    if (!context) {
        throw new Error("useToast must be used within ToastProvider");
    }

    return context;
}