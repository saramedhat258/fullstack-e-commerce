import { useCallback, useState } from "react";

export function useToast() {
    const [toast, setToast] = useState()

    const showToast = useCallback(({ message, type = "succsses" }: any) => {
        setToast({ message, type })
        setTimeout(() => setToast(null), 4000)
    }, [])

    const hideToast = useCallback(() => {
        setToast(null)
    }, [])
    
    return { toast, showToast, hideToast }
}
