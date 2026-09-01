import React from "react";

import { COffCanvas } from "@common/ui/dist/components/off-canvas";
import { IRuleViolation } from "@forms/core";

import { ValidationErrorEntry } from "./validation-entry";

interface IValidationProps {
    readonly violations: ReadonlyArray<IRuleViolation>;
}

/** Defines the validation component, which is an off canvas that displays a list of violations. */
export default function Validation({ violations }: IValidationProps): React.JSX.Element {
    return (
        <COffCanvas id="validation-errors">
            <COffCanvas.Header borderVisibility="visible"><h5>Validation Errors</h5></COffCanvas.Header>
            <COffCanvas.Body>
                {violations.length === 0
                    ? <div className="text-muted fst-italic">No validation issues found.</div>
                    : violations.map((violation, index) => <ValidationErrorEntry key={index} violation={violation} />)}
            </COffCanvas.Body>
        </COffCanvas>
    );
}
