import * as React from "react";

export interface ICOffCanvasHeaderProps {
     /** The optional children to display inside off canvas body. */
    readonly children?: React.ReactNode;
    /** An event handler for handling closing the off canvas component. */
    readonly handleClose: () => void;
}

export const COffCanvasHeader = ({ children, handleClose }: ICOffCanvasHeaderProps): React.JSX.Element => {
    return (
        <div className="c-offcanvas__header offcanvas-header">
            {children}
            {/* TODO: convert to cbutton component */}
            <button 
                type="button" 
                className="btn-close" 
                data-bs-dismiss="offcanvas" 
                aria-label="Close"
                onClick={handleClose}
            />
        </div>
    );
}