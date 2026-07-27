import * as React from "react";

export interface ICGridRowProps {
}

/** Defines the grid row component. */
export const CGridRow = ({ children }: React.PropsWithChildren<ICGridRowProps>): React.JSX.Element => {
    return (
        <div className="row">
            {children}
        </div>
    );
}