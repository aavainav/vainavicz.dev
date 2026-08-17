import * as React from "react";

import { CContainer } from "../container";
import { CGridColumn } from "./grid-column";
import { CGridRow } from "./grid-row";

export type CGridType = "normal" | "fluid";
export type CGridOrientation = "horizontal" | "vertical";

interface ICGridProps {
    /** An indicator on whether the container has gutters (spacing) or not. Default to true. */
    // TODO: add props for changing gutter sizes?
    readonly gutters?: boolean;
    /** An indicator on whether the column should fill the full height of the viewport. Default to false. */
    readonly fill?: boolean;
    /** An optional orientation for the grid. It will use the default c-container orientation if nothing is passed. */
    readonly orientation?: CGridOrientation;
    /** The type of grid, normal spacing, or span the entire width (fluid). Default to normal. */
    readonly type?: CGridType;
}

/** Defines the grid component. */
export default function CGrid({ gutters = true, fill = false, orientation, type = "normal", children }: React.PropsWithChildren<ICGridProps>): React.JSX.Element {
    return (
        <CContainer type={type} orientation={orientation} gutters={gutters} fill={fill}>
            {children}
        </CContainer>
    );
}

CGrid.Row = CGridRow;
CGrid.Column = CGridColumn;