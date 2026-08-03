import * as React from "react";

export interface ICCardHeaderProps {
}

export const CCardHeader = ({ children }: React.PropsWithChildren<ICCardHeaderProps>): React.JSX.Element => {
    return (
        <div className="c-card-header card-header d-flex align-items-end">
            {children}
        </div>
    );
}