import React from "react";
import { buildClasses } from "../../utils/class-names";

// TODO: Bootstrap only has 'sm' size for now. Create other sizes or look into how to set custom sizes.
export type CSpinnerSize = "sm";
export type CSpinnerVariant =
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
    readonly size?: CSpinnerSize;
    /** The variant of the spinner; default to primary. */
    readonly variant?: CSpinnerVariant | string;
}

/** Defines the spinner component. */
export default function CSpinner({ size, variant = "primary" }: ICSpinnerProps): React.JSX.Element {
    return (
        <div className={
            buildClasses(
                "spinner-border",
                size && size === "sm" ? "spinner-border-sm" : "",
                `text-${variant}`
            )} role="status">
            <span className="visually-hidden">Loading...</span>
        </div>
    );
}