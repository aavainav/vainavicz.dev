import React from "react";
import COffCanvas from "@common/ui/dist/components/off-canvas";

interface IAuditHistoryProps {
    /** An indicator whether to show the audit history or not. */
    readonly show: boolean;
}

export default function AuditHistory({ show }: IAuditHistoryProps): React.JSX.Element {
    return (
        <COffCanvas id="ethos" show={show}>
            <COffCanvas.Header>
                Header
            </COffCanvas.Header>
            <COffCanvas.Body>
                This is a body
            </COffCanvas.Body>
        </COffCanvas>
    );
}