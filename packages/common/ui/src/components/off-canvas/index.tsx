import React, { useState } from "react";
import { COffCanvasBody } from "./off-canvas-body";
import { COffCanvasHeader } from "./off-canvas-header";

interface ICOffCanvasProps {
    readonly id: string;
    readonly children: React.ReactNode;
}

function COffCanvas({ id, children }: ICOffCanvasProps): React.JSX.Element {
    const [show] = useState<boolean>(false);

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