import * as React from "react";

export type ButtonSize = "large" | "normal" | "small";
export type ButtonStyle = "default" | "muted";
export type ButtonType = "button" | "default" | "link" | "reset" | "submit";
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
    /** The style of the button. */
    readonly buttonStyle: ButtonStyle | string;
    /** The type of the button. */
    readonly type: ButtonType | string;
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
}

interface ICButtonState {
}

export default class CButton extends React.Component<ICButtonProps, ICButtonState> {
    static defaultProps: Partial<ICButtonProps> = {
        buttonStyle: "default",
        type: "button",
        variant: "primary",
        size: "normal",
        disabled: false,
    };

    render() {
        const { buttonStyle, variant, size, icon, text, disabled } = this.props;

        return (
            <div className={`c-button ${buttonStyle} ${variant} ${size} ${disabled ? "disabled" : ""}`}>
                {icon && <i className={`fa fa-${icon}`}></i>}
                {text}
            </div>
        );
    }
}