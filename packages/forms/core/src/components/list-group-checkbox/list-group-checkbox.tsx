import React from "react";
import FListGroupItem from "../list-group-item/list-group-item";
import FFieldCheckbox from "../field-checkbox/field-checkbox";

interface IFListGroupCheckboxProps {
    readonly id?: string;
    readonly disabled?: boolean;
    readonly label?: string;
    readonly value?: string;
    readonly checked?: boolean;
    readonly indeterminate?: boolean;
    onChange?: (checked: boolean) => void;
}

export default function FListGroupCheckbox({
    id,
    disabled = false,
    label,
    value,
    checked = false,
    indeterminate = false,
    children,
    onChange
}: React.PropsWithChildren<IFListGroupCheckboxProps>): React.JSX.Element {
    return (
        <FListGroupItem id={id} disabled={disabled} href="#" preventDefault onClick={() => onChange?.(!checked)}>
            <FFieldCheckbox className="list-group-checkbox" label={label} checked={checked} indeterminate={indeterminate} value={value} onChange={onChange}>
                {children}
            </FFieldCheckbox>
        </FListGroupItem>
    );
}
