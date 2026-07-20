import React from "react";
import { IReportHistory } from "@api/ethos";

import { CCard } from "@common/ui/dist/components/card";
import { CGrid } from "@common/ui/dist/components/grid";

interface IAuditHistoryEntryProps {
    /** A collection of history entries to display in the off canvas. */
    readonly entry: IReportHistory;
}

export const AuditHistoryEntry = ({ entry }: IAuditHistoryEntryProps): React.JSX.Element => {
    return (
        <div className="audit-history__entry mb-1">
            <CCard>
                <CCard.Header>
                    <h6>{entry.userName}</h6>
                    <small className="card-subtitle">{entry.officerId}</small>
                </CCard.Header>
                <CCard.Body>
                    <CGrid>
                        <CGrid.Column auto>
                            <span className="fw-bold">Inbox: </span>
                        </CGrid.Column>
                        <CGrid.Column>
                            <small>{entry.inboxName}</small>
                        </CGrid.Column>
                        <CGrid.Column auto>
                            <span className="fw-bold">Action: </span>
                        </CGrid.Column>
                        <CGrid.Column>
                            <small>{entry.actionPerformed}</small>
                        </CGrid.Column>
                    </CGrid>
                </CCard.Body>
                <CCard.Footer>
                    <small>{entry.logDate}</small>
                </CCard.Footer>
            </CCard>
        </div>
    );
}