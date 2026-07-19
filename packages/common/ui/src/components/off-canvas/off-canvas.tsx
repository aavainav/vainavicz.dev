import React from "react";

import { useCOffCanvas } from "./context";
import { COffCanvasBody } from "./off-canvas-body";
import { COffCanvasHeader } from "./off-canvas-header";

interface ICOffCanvasProps {
    /** The unique identifier for the off canvas. */
    readonly id: string;
    /** The children nodes to display inside the off canvas. */
    readonly children: React.ReactNode;
}

export default function COffCanvas({ id, children }: ICOffCanvasProps): React.JSX.Element {
    const context = useCOffCanvas();

    return (
        <div id={`${id}__offcanvas`} className={`offcanvas offcanvas-start ${context.showOffCanvas ? "show" : ""}`} tabIndex={-1}  aria-labelledby="offcanvasLabel">
            {children}
        </div>
    );
}

COffCanvas.Header = COffCanvasHeader;
COffCanvas.Body = COffCanvasBody;