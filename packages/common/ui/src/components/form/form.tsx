import * as React from "react";
import { buildClasses } from "../../utils/class-names";

interface ICFormProps {
    /** Whether the form should be displayed inline. */
    readonly inline?: boolean;
    /** Whether the form is validated. */
    readonly validated?: boolean;
    /** The content to be rendered inside the form. */
    readonly children?: React.ReactNode;
}

/** Defines the form component. */
export default function CForm({ inline = false, validated = false, children }: ICFormProps): React.JSX.Element {
    return (
        <div className={buildClasses(
            "c-form",
            inline ? "c-form__inline" : "" ,
            validated ? "c-form__validated" : ""
        )}>
            {children}
        </div>
    );
}