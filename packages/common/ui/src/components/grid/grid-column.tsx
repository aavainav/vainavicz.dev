import * as React from "react";
import { buildClasses } from "../../utils/class-names";

export interface ICGridColumnProps {
    /** An indicator on whether to auto size the column width; default to false. */
    readonly auto?: boolean;
    /** An indicator on whether the column should fill the full height of the viewport; default to false. */
    readonly fill?: boolean;
}

/** Defines the grid column component. */
export const CGridColumn = ({ auto = false, fill = false, children }: React.PropsWithChildren<ICGridColumnProps>): React.JSX.Element => {
    return (
        <div className={
            buildClasses(
                "col", 
                auto ? "col-auto" : "",
                fill ? "h-100" : ""
        )}>
            {children}
        </div>
    );
}