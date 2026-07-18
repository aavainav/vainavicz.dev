import * as React from "react";

export interface ICOffCanvasHeaderProps {
     /** The optional children to display inside off canvas body. */
    readonly children?: React.ReactNode;
}

export const COffCanvasHeader = ({ children }: ICOffCanvasHeaderProps): React.JSX.Element => {
    return (
        <div className="c-offcanvas__header offcanvas-header">
            {children}
            <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
        </div>
    );
}