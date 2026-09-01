import React, { useEffect, useRef } from "react";
import { buildClasses } from "../../utils/class-names";

export type FCheckboxLabelTextCase = "uppercase" | "capitalize" | "none";
export type FCheckboxType = "checkbox" | "radio";

interface IFFieldCheckboxProps {
    readonly id?: string;
    readonly checked?: boolean;
    readonly className?: string;
    readonly disabled?: boolean;
    readonly indeterminate?: boolean;
    readonly label?: string;
    readonly labelTextCase?: FCheckboxLabelTextCase;
    readonly switch?: boolean;
    readonly type?: FCheckboxType;
    readonly value?: string;
    onChange?: (checked: boolean) => void;
}

export default function FFieldCheckbox({
    id,
    checked = false,
    className = "",
    disabled = false,
    indeterminate = false,
    label,
    labelTextCase = "uppercase",
    switch: isSwitch = false,
    type = "checkbox",
    value,
    children,
    onChange
}: React.PropsWithChildren<IFFieldCheckboxProps>): React.JSX.Element {
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (inputRef.current) {
            inputRef.current.indeterminate = indeterminate;
        }
    }, [indeterminate]);

    const labelContent = children ?? label ?? "";

    return (
        <div className={buildClasses("form-check", isSwitch ? "form-switch" : "", !labelContent ? "ps-0" : "")}>
            <input
                ref={inputRef}
                id={id}
                type={type}
                className={buildClasses("form-check-input", "border-2", "border-dark", "rounded-0", !labelContent ? "ms-0" : "", className)}
                checked={checked}
                disabled={disabled}
                value={value}
                onChange={(event) => onChange?.(event.target.checked)}
            />
            {labelContent ? <label htmlFor={id} className={buildClasses("form-check-label", labelTextCase === "uppercase" ? "text-uppercase" : "")}>{labelContent}</label> : null}
        </div>
    );
}
