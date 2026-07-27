import * as React from "react";
import { useCOffCanvas } from "./context";

export interface ICOffCanvasHeaderProps {
}

export const COffCanvasHeader = ({ children }: React.PropsWithChildren<ICOffCanvasHeaderProps>): React.JSX.Element => {
     const context = useCOffCanvas();

    return (
        <div className="c-offcanvas__header offcanvas-header">
            {children}
            {/* TODO: convert to cbutton component */}
            <button 
                type="button" 
                className="btn-close" 
                data-bs-dismiss="offcanvas" 
                aria-label="Close"
                onClick={context.hideOffCanvas}
            />
        </div>
    );
}