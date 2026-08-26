import React from "react";
import { buildClasses } from "@common/ui/dist/utils/class-names";

export type ControlBorderEdge = "all" | "top" | "right" | "bottom" | "left";
export type ControlBorderEdges = ControlBorderEdge | ControlBorderEdge[];
// TODO: support "wizard" style borders that only have a bottom border.
export type ControlBorderStyle = "form" | "wizard";
export type ControlBorderVisibility = "visible" | "hidden";
export type ControlLabelFontWeight = "normal" | "bold";
export type ControlLabelTextCase = "uppercase" | "capitalize" | "none";

interface IFFieldControlProps {
    readonly border?: ControlBorderVisibility;
    readonly borderEdges?: ControlBorderEdges;
    readonly borderStyle?: ControlBorderStyle;
    readonly description?: string;
    /** Feedback message will only work for wizard style fields. Form style fields will display the feedback message in the violation summary component. */
    readonly feedback?: string;
    readonly label?: string;
    readonly labelFor?: string;
    readonly labelFontWeight?: ControlLabelFontWeight;
    readonly labelTextCase?: ControlLabelTextCase;
    readonly required?: boolean;
    readonly invalid?: boolean;
    readonly valid?: boolean;
}

function getBorderEdges(edges: ControlBorderEdges): Record<ControlBorderEdge, boolean> {
    const allEdges: ControlBorderEdge[] = ["top", "right", "bottom", "left"];
    const map = {} as Record<ControlBorderEdge, boolean>;

    allEdges.forEach(edge => {
        map[edge] = edges === "all" || (Array.isArray(edges) && edges.includes(edge));
    });

    return map;
}

/** A field control wraps input and provides support for labels and validation feedback. */
export default function FFieldControl({
    border = "visible",
    borderEdges = "all",
    description,
    feedback,
    label,
    labelFor,
    labelFontWeight = "normal",
    labelTextCase = "uppercase",
    required = false,
    invalid = false,
    valid = false,
    children
}: React.PropsWithChildren<IFFieldControlProps>): React.JSX.Element {
    const edges = getBorderEdges(borderEdges);

    return (
        <div className={buildClasses(
            "position-relative border-dark",
            border === "hidden" ? "border-0" : "",
            border === "visible" && borderEdges === "all" ? "border-dark" : "",
            border === "visible" && edges.top ? "border-top" : "",
            border === "visible" && edges.right ? "border-end" : "",
            border === "visible" && edges.bottom ? "border-bottom" : "",
            border === "visible" && edges.left ? "border-start" : ""
        )}>
            {label && (
                <label htmlFor={labelFor} className={buildClasses(
                    "form-label", "position-absolute", "ms-1", "mb-0", "fs-6",
                    labelFontWeight === "bold" ? "fw-bold" : "",
                    labelTextCase === "uppercase" ? "text-uppercase" : "",
                    labelTextCase === "capitalize" ? "text-capitalize" : ""
                )}>
                    {label} {required && <span className="text-danger">*</span>}
                </label>
            )}
            {children}
            {feedback ? (
                <div className={buildClasses(invalid || !valid ? "invalid-feedback" : "", valid ? "valid-feedback" : "")}>
                    {feedback}
                </div>
            ) : description ? (
                // TODO: move description to outside the border.
                <small className="form-text text-muted d-inline-block">{description}</small>
            ) : null}
        </div>
    );
}
