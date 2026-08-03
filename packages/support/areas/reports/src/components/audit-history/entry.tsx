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
                    <h5>{entry.userName}</h5>
                    <small className="card-subtitle ms-2">{entry.officerId}</small>
                </CCard.Header>
                <CCard.Body>
                    <CGrid>
                        <CGrid.Column auto>
                            <span className="fw-light">Inbox: </span>
                        </CGrid.Column>
                        <CGrid.Column>
                            <small className="fw-bold text-secondary">{entry.inboxName}</small>
                        </CGrid.Column>
                        <CGrid.Column auto>
                            <span className="fw-light">Action: </span>
                        </CGrid.Column>
                        <CGrid.Column>
                            <small className="fw-bold text-secondary">{entry.actionPerformed}</small>
                        </CGrid.Column>
                    </CGrid>
                </CCard.Body>
                <CCard.Footer>
                    <small>created: {entry.logDate}</small>
                </CCard.Footer>
            </CCard>
        </div>
    );
}