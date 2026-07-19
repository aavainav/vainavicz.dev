import React from "react";
import { IReportHistory } from "@api/ethos";

interface IAuditHistoryEntryProps {
    /** A collection of history entries to display in the off canvas. */
    readonly entry: IReportHistory;
}

export const AuditHistoryEntry = ({ entry }: IAuditHistoryEntryProps): React.JSX.Element => {
    return (
        <div className="audit-history__entry">
            <span>{entry.userName}</span>
            <span>{entry.officerId}</span>
            <span>{entry.inboxName}</span>
            <span>{entry.actionPerformed}</span>
        </div>
    );
}