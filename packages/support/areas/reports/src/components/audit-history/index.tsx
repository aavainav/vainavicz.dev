import React from "react";
import { IReportHistory } from "@api/ethos";
import { COffCanvas } from "@common/ui/dist/components/off-canvas";

import { AuditHistoryEntry } from "./entry";

interface IAuditHistoryProps {
    /** A collection of history entries to display in the off canvas. */
    readonly entries: Array<IReportHistory>;
}

export default function AuditHistory({ entries }: IAuditHistoryProps): React.JSX.Element {
    return (
        <COffCanvas id="audit-history">
            <COffCanvas.Header>Audit History</COffCanvas.Header>
            <COffCanvas.Body>
                {entries && entries.length > 0 ? entries.map((entry, index) => <AuditHistoryEntry key={index} entry={entry} />) : <p>No history entries for the report.</p>}
            </COffCanvas.Body>
        </COffCanvas>
    );
}