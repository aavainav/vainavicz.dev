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
    /** The icon to be displayed inside the button. */
    readonly icon?: string;
    /** The link URL for the button (if it's a link). */
    readonly link?: string;
    /** The text to be displayed inside the button. */
    readonly text?: string;
    /** An optional subtext to be displayed under the text. */
    readonly subtext?: string;
    /** Whether the button is disabled. Default to false. */
    readonly disabled?: boolean;
    /** The button on click handler. */
    onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
}

/** Defines the button component. */
export default function CButton({ 
    id, 
    disabled = false,
    icon, 
    size = "normal",
    subtext,
    text, 
    variant = "primary", 
    type = "button", 
    onClick }: ICButtonProps): React.JSX.Element {

    return (
        <button
            id={id}
            type={type}
            className={`c-button btn btn-${variant} ${size} ${disabled ? "disabled" : ""}`}
            onClick={onClick}
            disabled={disabled}>
            <div className="d-flex align-items-center">
                {icon && <div className="p-2"><i className={`bi ${icon}`}></i></div>}
                <div className="d-flex flex-column align-items-start">
                    <span className="fw-bold">{text}</span>
                    {subtext && <small className="text-muted">{subtext}</small>}
                </div>
            </div>
        </button>
    );
}