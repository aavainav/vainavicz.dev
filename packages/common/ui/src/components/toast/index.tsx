import React, { useEffect, useRef } from "react";
import Toast from "bootstrap/js/dist/toast";

export type ToastType = "danger" | "info" | "success" | "warning";
export type ToastVariant = 
    "primary" | 
    "secondary" | 
    "success" | 
    "info" | 
    "warning" | 
    "danger" | 
    "light" | 
    "dark" | 
    "link" |
    "none" |
    "outline-primary" | 
    "outline-secondary" | 
    "outline-success" | 
    "outline-info" | 
    "outline-warning" | 
    "outline-danger" | 
    "outline-light" | 
    "outline-dark";

interface ICToastProps {
    /** The message to display inside the toast. */
    readonly message: string;
    /** The type of toast to display. */
    readonly type: ToastType;
    /** The variant for the toast. */
    readonly variant?: ToastVariant;
    /** Invoked when the toast is closed. */
    readonly onClose: () => void;
}

export default function CToast({ message, type, variant = "primary", onClose }: ICToastProps): React.JSX.Element {
    const elementRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const element = elementRef.current;
        if (!element) return;

        const toast = Toast.getOrCreateInstance(element);
        toast.show();

        const handleHidden = () => {
            onClose();
            toast.dispose();
        };

        element.addEventListener("hidden.bs.toast", handleHidden);
        return () => element.removeEventListener("hidden.bs.toast", handleHidden);
    }, [onClose]);

    const getToastIconClass = (type: ToastType): string => {
        const icons: Record<string, string> = {
            danger: "bi-exclamation-circle text-danger",
            warning: "bi-exclamation-triangle text-warning",
            success: "bi-check-circle text-success",
            info: "bi-info-circle text-info",
        };

        return `me-1 ${icons[type] || ""}`;
    };

    return (
        <div 
            ref={elementRef} 
            className="toast"
            role="alert" 
            aria-live="assertive" 
            aria-atomic="true"
        >
            <div className="toast-header">
                <i className={getToastIconClass(type)}></i>
                <button 
                    type="button" 
                    className="btn-close" 
                    onClick={() => Toast.getInstance(elementRef.current!)?.hide()} 
                    aria-label="Close"
                ></button>
            </div>
            <div className="toast-body">{message}</div>
        </div>
    );
}