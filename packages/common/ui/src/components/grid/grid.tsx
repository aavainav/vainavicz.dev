import * as React from "react";

import { CContainer } from "../container";
import { CGridColumn } from "./column";
import { CGridRow } from "./row";

export type CGridType = "normal" | "fluid";
export type CGridOrientation = "horizontal" | "vertical";

interface ICGridProps {
    /** An optional orientation for the grid. It will use the default c-container orientation if nothing is passed. */
    readonly orientation?: CGridOrientation;
    /** The type of grid, normal spacing, or span the entire width (fluid). Default to normal. */
    readonly type?: CGridType;
    /** The content to be rendered inside the card. */
    readonly children?: React.ReactNode;
}

/** Defines the grid component. */
export default function CGrid({ orientation, type = "normal", children }: ICGridProps ): React.JSX.Element {
    return (
        <CContainer type={type} orientation={orientation}>
            {children}
        </CContainer>
    );
}

CGrid.Row = CGridRow;
CGrid.Column = CGridColumn;