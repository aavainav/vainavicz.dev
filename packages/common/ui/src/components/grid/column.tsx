import * as React from "react";
import { buildClasses } from "../../utils/class-names";

export interface ICGridColumnProps {
    /** An indicator on whether to auto size the column width. Default to false. */
    readonly auto?: boolean;
    /** The content to be rendered inside the card. */
    readonly children?: React.ReactNode;
}

/** Defines the grid column component. */
export const CGridColumn = ({ auto = false, children }: ICGridColumnProps ): React.JSX.Element => {
    return (
        <div className={buildClasses("col", auto ? "col-auto" : "")}>
            {children}
        </div>
    );
}