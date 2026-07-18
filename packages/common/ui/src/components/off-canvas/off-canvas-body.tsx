import * as React from "react";

export interface ICOffCanvasBodyProps {
    /** The optional children to display inside off canvas body. */
    readonly children?: React.ReactNode;
}

export const COffCanvasBody = ({ children }: ICOffCanvasBodyProps): React.JSX.Element => {
    return (
        <div className="offcanvas-body">
            {children}
        </div>
    );
}