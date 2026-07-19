import * as React from "react";

export interface ICGridColumnProps {
    /** The content to be rendered inside the card. */
    readonly children?: React.ReactNode;
}

/** Defines the grid column component. */
export const CGridColumn = ({ children }: ICGridColumnProps ): React.JSX.Element => {
    return (
        <div className="col">
            {children}
        </div>
    );
}