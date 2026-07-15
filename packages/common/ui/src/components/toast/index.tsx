import * as React from "react";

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
    /** The text to display inside the toast. */
    readonly text: string;
    /** The variant for the toast. */
    readonly variant: ToastVariant;
}

export default function CToast({ text, variant }: ICToastProps): React.JSX.Element {
    return (
        <div className={`toast align-items-center text-bg-${variant} border-0`} role="alert" aria-live="assertive" aria-atomic="true">
            <div className="d-flex">
                <div className="toast-body">
                    {text}
                </div>
                <button type="button" className="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
            </div>
        </div>
    );
}