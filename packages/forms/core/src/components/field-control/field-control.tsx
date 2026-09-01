import React from "react";
import { buildClasses } from "@common/ui/dist/utils/class-names";

export type FControlBorderEdge = "all" | "top" | "right" | "bottom" | "left";
export type FControlBorderEdges = FControlBorderEdge | FControlBorderEdge[];
export type FControlBorderStyle = "form" | "wizard";
export type FControlBorderVisibility = "visible" | "hidden";
export type FControlLabelFontWeight = "normal" | "bold";
export type FControlLabelTextCase = "uppercase" | "capitalize" | "none";

interface IFFieldControlProps {
    readonly border?: FControlBorderVisibility;
    readonly borderEdges?: FControlBorderEdges;
    readonly borderStyle?: FControlBorderStyle;
    readonly description?: string;
    readonly label?: string;
    readonly labelFor?: string;
    readonly labelFontWeight?: FControlLabelFontWeight;
    readonly labelTextCase?: FControlLabelTextCase;
    readonly required?: boolean;
}

function getBorderEdges(edges: FControlBorderEdges): Record<FControlBorderEdge, boolean> {
    const allEdges: FControlBorderEdge[] = ["top", "right", "bottom", "left"];
    const map = {} as Record<FControlBorderEdge, boolean>;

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
    label,
    labelFor,
    labelFontWeight = "normal",
    labelTextCase = "uppercase",
    required = false,
    children
}: React.PropsWithChildren<IFFieldControlProps>): React.JSX.Element {
    const edges = getBorderEdges(borderEdges);

    return (
        <div className={buildClasses(
            "f-field-control position-relative border-dark",
            border === "hidden" ? "border-0" : "",
            border === "visible" && borderEdges === "all" ? "border-dark" : "",
            border === "visible" && edges.top ? "border-top" : "",
            border === "visible" && edges.right ? "border-end" : "",
            border === "visible" && edges.bottom ? "border-bottom" : "",
            border === "visible" && edges.left ? "border-start" : ""
        )}>
            {label && (
                <label htmlFor={labelFor} className={buildClasses(
                    "f-field-control-label", "form-label", "position-absolute", "ms-1", "mb-0", "fs-6",
                    labelFontWeight === "bold" ? "fw-bold" : "",
                    labelTextCase === "uppercase" ? "text-uppercase" : "",
                    labelTextCase === "capitalize" ? "text-capitalize" : ""
                )}>
                    {label} {required && <span className="text-danger">*</span>}
                </label>
            )}
            {children}
            {description && (
                <small className="form-text text-muted d-inline-block">{description}</small>
            )}
        </div>
    );
}
