import React from "react";
import { COffCanvasBody } from "./off-canvas-body";
import { COffCanvasHeader } from "./off-canvas-header";

interface ICOffCanvasProps {
    /** The unique identifier for the off canvas. */
    readonly id: string;
    /** An indicator of whether or not to show the off canvas component. */
    readonly show: boolean;
    /** The children nodes to display inside the off canvas. */
    readonly children: React.ReactNode;
}

function COffCanvas({ id, show, children }: ICOffCanvasProps): React.JSX.Element {
    return (
        <div id={`${id}__offcanvas`} className={`offcanvas offcanvas-start ${show ? "show" : ""}`} tabIndex={-1}  aria-labelledby="offcanvasLabel">
            {children}
        </div>
    );
}

COffCanvas.Header = COffCanvasHeader;
COffCanvas.Body = COffCanvasBody;

// Attach sub-components with a type intersection so TS recognizes them
const CCompoundOffCanvas = Object.assign(COffCanvas, {
    Header: COffCanvasHeader,
    Body: COffCanvasBody,
});

export default CCompoundOffCanvas;