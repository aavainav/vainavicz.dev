import * as React from "react";
import { buildClasses } from "../../utils/class-names";

export interface ICGridRowProps {
    /** An indicator on whether the row should fill the full height of the viewport. Default to false. */
    readonly fill?: boolean;
}

/** Defines the grid row component. */
export const CGridRow = ({ fill, children }: React.PropsWithChildren<ICGridRowProps>): React.JSX.Element => {
    return (
        <div className={
            buildClasses(
                "row", 
                fill ? "h-100" : ""
        )}>
            {children}
        </div>
    );
}