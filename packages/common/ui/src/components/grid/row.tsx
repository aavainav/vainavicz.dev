import * as React from "react";

export interface ICGridRowProps {
    /** The content to be rendered inside the card. */
    readonly children?: React.ReactNode;
}

/** Defines the grid row component. */
export const CGridRow = ({ children }: ICGridRowProps ): React.JSX.Element => {
    return (
        <div className="row">
            {children}
        </div>
    );
}