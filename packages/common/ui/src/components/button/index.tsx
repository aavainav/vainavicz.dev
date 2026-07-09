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
    /** Whether the button is disabled. */
    readonly disabled: boolean;
    /** The button on click handler. */
    onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
}

interface ICButtonState {
}

/** Defines the button component. */
export default class CButton extends React.Component<ICButtonProps, ICButtonState> {
    static defaultProps: Partial<ICButtonProps> = {
        type: "button",
        variant: "primary",
        size: "normal",
        disabled: false,
    };

    render() {
        const { id, variant, size, icon, text, type, disabled, onClick } = this.props;

        return (
            <button
                id={id}
                type={type}
                className={`c-button btn btn-${variant} ${size} ${disabled ? "disabled" : ""}`}
                onClick={onClick}
                disabled={disabled}>
                {icon && <i className={`fa fa-${icon}`}></i>}
                {text}
            </button>
        );
    }
}