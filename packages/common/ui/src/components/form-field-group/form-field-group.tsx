import React from "react";

interface ICFormFieldGroupProps {
    /** The label to display above the field group. */
    readonly label: string;
}

export default function CFormFieldGroup({ label, children }: React.PropsWithChildren<ICFormFieldGroupProps>): React.JSX.Element {
    return (
        <fieldset>
            <legend className="c-label mb-2">{label}</legend>
            {children}
        </fieldset>
    );
}