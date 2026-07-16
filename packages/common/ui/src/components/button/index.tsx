import * as React from "react";

export type ButtonSize = "large" | "normal" | "small";
export type ButtonType = "button" | "reset" | "submit" | undefined;
export type ButtonVariant = 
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

interface ICButtonProps {
    /** The unique identifier used for the dropdown. */
    readonly id: string;
    /** The type of the button. */
    readonly type: ButtonType;
    /** The variant of the button. */
    readonly variant: ButtonVariant | string;
    /** The size of the button. */
    readonly size: ButtonSize | string;
    /** The link URL for the button (if it's a link). */
    readonly link?: string;
    /** Whether the button is disabled. Default to false. */
    readonly disabled?: boolean;
    /** Optional children to render inside the button. If not provided then the text property will be used. */
    readonly children?: React.ReactNode;
    /** The button on click handler. */
    onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
}

/** Defines the button component. */
export default function CButton({ 
    id, 
    disabled = false,
    size = "normal",
    variant = "primary", 
    type = "button", 
    children,
    onClick }: ICButtonProps): React.JSX.Element {

    return (
        <button
            id={id}
            type={type}
            className={`c-button btn btn-${variant} ${size} ${disabled ? "disabled" : ""}`}
            onClick={onClick}
            disabled={disabled}>

            {children}
        </button>
    );
}