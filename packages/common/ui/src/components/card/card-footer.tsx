import * as React from "react";

export interface ICCardFooterProps {
}

export const CCardFooter = ({ children }: React.PropsWithChildren<ICCardFooterProps>): React.JSX.Element => {
    return (
        <div className="c-card-footer card-footer text-muted">
            {children}
        </div>
    );
}