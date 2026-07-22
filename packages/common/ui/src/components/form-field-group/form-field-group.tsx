import React from "react";

interface ICFormFieldGroupProps {
    /** The label to display above the field group. */
    readonly label: string;
    readonly children: React.ReactNode;
}

export default function CFormFieldGroup({ label, children }: ICFormFieldGroupProps): React.JSX.Element {
    return (
        <fieldset>
            <legend className="c-label mb-2">{label}</legend>
            {children}
        </fieldset>
    );
}