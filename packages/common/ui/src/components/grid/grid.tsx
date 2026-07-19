import * as React from "react";

import { CContainer } from "../container";
import { CGridColumn } from "./column";
import { CGridRow } from "./row";

export type GridType = "normal" | "fluid";

interface ICGridProps {
    /** The type of grid, normal spacing, or span the entire width (fluid). Default to normal. */
    readonly type?: GridType;
    /** The content to be rendered inside the card. */
    readonly children?: React.ReactNode;
}

/** Defines the grid component. */
export default function CGrid({ type = "normal", children }: ICGridProps ): React.JSX.Element {
    return (
        <CContainer type={type}>
            {children}
        </CContainer>
    );
}

CGrid.Row = CGridRow;
CGrid.Column = CGridColumn;