import React from "react";

export type SpinnerVariant =
    "primary" | 
    "secondary" | 
    "success" | 
    "info" | 
    "warning" | 
    "danger" | 
    "light" | 
    "dark" | 
    "link" |
    "none";

interface ICSpinnerProps {
    /** The variant of the spinner. Default to primary. */
    readonly variant?: SpinnerVariant | string;
}

/** Defines the spinner component. */
export default function CSpinner({ variant = "primary" }: ICSpinnerProps): React.JSX.Element {
    return (
        <div className={`spinner-border text-${variant}`} role="status">
            <span className="visually-hidden">Loading...</span>
        </div>
    );
}