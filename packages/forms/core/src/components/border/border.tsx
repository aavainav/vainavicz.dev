import React from "react";
import { buildClasses } from "@common/ui/dist/utils/class-names";

export type FBorderEdge = "all" | "top" | "right" | "bottom" | "left";
export type FBorderEdges = FBorderEdge | FBorderEdge[];
export type FBorderVisibility = "visible" | "hidden";

interface IFBorderProps {
    readonly border?: FBorderVisibility;
    /** The edges to apply the border to; pass an array (e.g. `["top", "bottom"]`) or "all". Defaults to "all". */
    readonly borderEdges?: FBorderEdges;
}

function getBorderEdges(edges: FBorderEdges): Record<FBorderEdge, boolean> {
    const allEdges: FBorderEdge[] = ["top", "right", "bottom", "left"];
    const map = {} as Record<FBorderEdge, boolean>;

    allEdges.forEach(edge => {
        map[edge] = edges === "all" || (Array.isArray(edges) && edges.includes(edge));
    });

    return map;
}

export default function FBorder({ border = "visible", borderEdges = "all", children }: React.PropsWithChildren<IFBorderProps>): React.JSX.Element {
    const edges = getBorderEdges(borderEdges);

    return (
        <div className={buildClasses(
            "border-dark",
            border === "hidden" ? "border-0" : "",
            border === "visible" && borderEdges === "all" ? "border" : "",
            edges.top ? "border-top" : "",
            edges.right ? "border-end" : "",
            edges.bottom ? "border-bottom" : "",
            edges.left ? "border-start" : ""
        )}>
            {children}
        </div>
    );
}
