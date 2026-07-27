import * as React from "react";
import { buildClasses } from "../../utils/class-names";

export interface ICGridColumnProps {
    /** An indicator on whether to auto size the column width. Default to false. */
    readonly auto?: boolean;
}

/** Defines the grid column component. */
export const CGridColumn = ({ auto = false, children }: React.PropsWithChildren<ICGridColumnProps>): React.JSX.Element => {
    return (
        <div className={buildClasses("col", auto ? "col-auto" : "")}>
            {children}
        </div>
    );
}