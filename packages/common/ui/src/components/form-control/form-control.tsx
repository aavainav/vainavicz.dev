import React from "react";
import { buildClasses } from "../../utils/class-names";

export type CFormControlLabelVariant = 
    "primary" | 
    "secondary" | 
    "success" | 
    "info" | 
    "warning" | 
    "danger" | 
    "light" | 
    "dark" | 
    "link" |
    "none";

interface ICFormControlProps {
    readonly description?: string;
    readonly feedback?: string;
    readonly label?: string;
    readonly labelFor?: string;
    readonly labelVariant?: CFormControlLabelVariant;
    readonly required?: boolean;
    readonly invalid?: boolean;
    readonly valid?: boolean;
}

/** Defines the form control component. The form control is wrapper for a form input to provide support for labels and validation feedback. */
export default function CFormControl({ 
    description, 
    feedback, 
    label, 
    labelFor, 
    labelVariant = "secondary",
    required = false, 
    invalid = false, 
    valid = false, 
    children 
}: React.PropsWithChildren<ICFormControlProps>): React.JSX.Element {

    return (
        <div className="c-form-control">
            {label && <label htmlFor={labelFor} className={`form-label text-${labelVariant} fst-italic fw-bold`}>{label} {required && <span className="text-danger">*</span>}</label>}
            {children}
            {feedback && 
                <div className={
                    buildClasses(
                        invalid || !valid ? "invalid-feedback" : "",
                        valid ? "valid-feedback" : ""
                    )
                }>
                    {feedback}
                </div>
            }
            {description &&
                <small className="form-text text-muted d-inline-block">
                    {description}
                </small>
            }
        </div>
    );
}