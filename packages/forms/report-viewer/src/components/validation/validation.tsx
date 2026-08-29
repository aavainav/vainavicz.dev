import React from "react";

import { COffCanvas } from "@common/ui/dist/components/off-canvas";

export default function Validation(): React.JSX.Element {
    return (
        <COffCanvas id="validation-errors">
            <COffCanvas.Header borderVisibility="visible"><h5>Validation Errors</h5></COffCanvas.Header>
            <COffCanvas.Body>
                
            </COffCanvas.Body>
        </COffCanvas>
    );
}