import * as React from "react";
import { buildClasses } from "../../utils/class-names";

interface ICFormProps {
    /** Whether the form should be displayed inline. */
    readonly inline?: boolean;
    /** Whether the form is validated. */
    readonly validated?: boolean;
}

/** Defines the form component. */
export default function CForm({ inline = false, validated = false, children }: React.PropsWithChildren<ICFormProps>): React.JSX.Element {
    return (
        <form className={buildClasses(
            "c-form",
            inline ? "c-form__inline" : "" ,
            validated ? "c-form__was-validated" : ""
        )}>
            {children}
        </form>
    );
}