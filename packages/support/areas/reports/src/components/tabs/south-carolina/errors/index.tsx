import React from "react";
import { COffCanvas } from "@common/ui/dist/components/off-canvas";

interface IErrorsProps {
}

export default function Errors({ }: IErrorsProps): React.JSX.Element {
    return (
        <COffCanvas id="errors">
            <COffCanvas.Header borderVisibility="visible"><h5>Errors</h5></COffCanvas.Header>
            <COffCanvas.Body>
                Test
            </COffCanvas.Body>
        </COffCanvas>
    );
}