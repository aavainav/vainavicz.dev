import * as React from "react";

export interface ICCardFooterProps {
    /** The content to be rendered inside the card. */
    readonly children?: React.ReactNode;
}

export const CCardFooter = ({ children }: ICCardFooterProps ): React.JSX.Element => {
    return (
        <div className="c-card-footer card-footer text-muted">
            {children}
        </div>
    );
}