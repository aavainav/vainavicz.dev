import * as React from "react";
import { buildClasses } from "../../utils/class-names";

export type ButtonSize = "lg" | "normal" | "sm";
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
    /** An indicator to use a block style button. A block button will fill the width of it's container. Default to false. */
    readonly block?: boolean;
    /** The type of the button. */
    readonly type: ButtonType;
    /** The variant of the button. */
    readonly variant: ButtonVariant | string;
    /** The size of the button. */
    readonly size?: ButtonSize | string;
    /** The link URL for the button (if it's a link). */
    readonly link?: string;
    /** Whether the button is disabled. Default to false. */
    readonly disabled?: boolean;
    /** The button on click handler. */
    onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
    /** The key board button press event handler. */
    onKeyDown?: (event: React.KeyboardEvent<HTMLButtonElement>) => void;
}

/** Defines the button component. */
export default function CButton({ 
    id, 
    block = false,
    disabled = false,
    size = "normal",
    variant = "primary", 
    type = "button", 
    children,
    onClick,
    onKeyDown
}: React.PropsWithChildren<ICButtonProps>): React.JSX.Element {

    return (
        <button
            id={id}
            type={type}
            className={buildClasses(
                "c-button",
                "btn",
                `btn-${variant}`,
                size === "normal" ? "" : `btn-${size}`,
                disabled ? "disabled" : "",
                block ? "w-100" : ""
            )}
            disabled={disabled}
            onClick={onClick}
            onKeyDown={onKeyDown}
        >
            {children}
        </button>
    );
}