import React from "react";
import { COffCanvas } from "@common/ui/dist/components/off-canvas";

interface IAuditHistoryProps {
}

export default function AuditHistory({ }: IAuditHistoryProps): React.JSX.Element {
    return (
        <COffCanvas id="ethos">
            <COffCanvas.Header>
                Header
            </COffCanvas.Header>
            <COffCanvas.Body>
                This is a body
            </COffCanvas.Body>
        </COffCanvas>
    );
}