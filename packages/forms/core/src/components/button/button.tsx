import React from "react";
import { buildClasses } from "@common/ui/dist/utils/class-names";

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

interface IFButtonProps {
    readonly buttonStyle?: ButtonStyle;
    readonly type?: ButtonType;
    readonly variant?: ButtonVariant;
    readonly size?: ButtonSize;
    readonly icon?: string;
    readonly link?: string;
    readonly text?: string;
    /** True to show the button active/focus shadow or false to hide it; the default is true. */
    readonly shadow?: boolean;
    readonly disabled?: boolean;
    readonly className?: string;
    onClick?: (event: React.MouseEvent<HTMLElement>) => void;
}

function getButtonVisualClasses(buttonStyle: ButtonStyle, variant: ButtonVariant, size: ButtonSize, shadow: boolean): string {
    const classes = [
        "btn",
        size === "small" ? "btn-sm" : "",
        size === "large" ? "btn-lg" : "",
        shadow ? "" : "shadow-none"
    ];

    if (buttonStyle === "default") {
        if (variant !== "none") {
            classes.push(`btn-${variant}`);
        }
    }
    else {
        const hasOutline = variant.startsWith("outline");
        classes.push(hasOutline ? "btn-muted-outline" : "btn-muted");

        if (variant !== "link" && variant !== "none") {
            classes.push(`btn-muted-${variant}`);
        }
    }

    return buildClasses(...classes);
}

export default function FButton({
    buttonStyle = "default",
    type = "default",
    variant = "primary",
    size = "normal",
    icon,
    link,
    text,
    shadow = true,
    disabled = false,
    className,
    children,
    onClick
}: React.PropsWithChildren<IFButtonProps>): React.JSX.Element {
    const content = children ?? (
        <>
            {icon && <i className={buildClasses(icon, text ? "pe-1" : "")} />}
            {text}
        </>
    );

    const resolvedType = type === "default" ? (link ? "link" : "button") : type;
    const visualClasses = getButtonVisualClasses(buttonStyle, variant, size, shadow);

    if (resolvedType === "link") {
        const href = link || "#";

        return (
            <a
                href={href}
                role={href[0] === "#" ? "button" : "link"}
                aria-disabled={disabled ? "true" : undefined}
                tabIndex={disabled ? -1 : undefined}
                className={buildClasses(visualClasses, disabled ? "disabled" : "", className)}
                onClick={onClick}
            >
                {content}
            </a>
        );
    }

    return (
        <button type={resolvedType as "button" | "reset" | "submit"} className={buildClasses(visualClasses, className)} disabled={disabled} onClick={onClick}>
            {content}
        </button>
    );
}
