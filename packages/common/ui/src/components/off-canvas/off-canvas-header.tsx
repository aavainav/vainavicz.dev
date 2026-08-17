import * as React from "react";
import { useCOffCanvas } from "./context";
import { buildClasses } from "../../utils/class-names";

type COffCanvasHeaderBorderVisibility = "visible" | "hidden";

export interface ICOffCanvasHeaderProps {
    /** An optional type for showing or hiding a border in the off canvas header component; default to hidden. */
    readonly borderVisibility?: COffCanvasHeaderBorderVisibility;
}

export const COffCanvasHeader = ({ borderVisibility = "hidden", children }: React.PropsWithChildren<ICOffCanvasHeaderProps>): React.JSX.Element => {
     const context = useCOffCanvas();

    return (
        <div className={buildClasses(
            "c-offcanvas__header",
            "offcanvas-header",
            borderVisibility === "visible" ? "border-bottom" : ""
        )}>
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