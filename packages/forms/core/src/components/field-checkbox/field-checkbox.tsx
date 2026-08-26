import React, { useEffect, useRef } from "react";
import { buildClasses } from "@common/ui/dist/utils/class-names";

export type CheckboxType = "checkbox" | "radio";

interface IFFieldCheckboxProps {
    readonly id?: string;
    readonly type?: CheckboxType;
    readonly className?: string;
    readonly label?: string;
    readonly value?: string;
    readonly checked?: boolean;
    readonly indeterminate?: boolean;
    readonly disabled?: boolean;
    readonly switch?: boolean;
    onChange?: (checked: boolean) => void;
}

export default function FFieldCheckbox({
    id,
    type = "checkbox",
    className = "",
    label,
    value,
    checked = false,
    indeterminate = false,
    disabled = false,
    switch: isSwitch = false,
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
            {labelContent ? <label htmlFor={id} className="form-check-label">{labelContent}</label> : null}
        </div>
    );
}
