import React, { useState, useEffect } from "react";
import { IReportHistory } from "@api/ethos";
import { useService } from "@common/react";

import { CIcon } from "@common/ui/dist/components/icon";
import { COffCanvas } from "@common/ui/dist/components/off-canvas";
import { CSpinner } from "@common/ui/dist/components/spinner";

import { AuditHistoryEntry } from "./audit-history-entry";
import { IReportService } from "../../../../services";

interface IAuditHistoryProps {
    /** The id of the report to display the audit history for. */
    readonly reportId: number;
}

export default function AuditHistory({ reportId }: IAuditHistoryProps): React.JSX.Element {
    const [reportHistory, setReportHistory] = useState<Array<IReportHistory>>([]);
    const [errorMessage, setErrorMessage] = useState<string>("");
    const [hasError, setHasError] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    const reportService = useService<IReportService>(IReportService);

    useEffect(() => {
        const getReportHistory = async () => {
            try {
                setIsLoading(true);
                const response = await reportService.getReportHistoryById(reportId);

                if (!response.success && response.error) {
                    setErrorMessage(response.error);
                    setHasError(true);

                    return;
                }

                if (response.result) setReportHistory(response.result);

            } catch (error) {
                setErrorMessage(String(error));
            } finally {
                setIsLoading(false);
            }
        };

        getReportHistory();
    }, []);

    if (hasError) {
        return (
            // TODO: Move this into a component, it's the same as in the loader component?
            <div className="d-flex border p-4 justify-content-center">
                <span className="d-flex align-items-center text-muted fst-italic">
                    <span className="me-4"><CIcon icon="exclamation-circle-fill" size="lg" /></span>
                    {errorMessage}
                </span>
            </div>
        );
    }

    return (
        <COffCanvas id="audit-history">
            <COffCanvas.Header borderVisibility="visible"><h5>Audit History</h5></COffCanvas.Header>
            <COffCanvas.Body>
                {isLoading && <CSpinner variant="secondary" />}
                {reportHistory && reportHistory.length > 0 ? reportHistory.map((entry, index) => <AuditHistoryEntry key={index} entry={entry} />) : <p>No history entries for the report.</p>}
            </COffCanvas.Body>
        </COffCanvas>
    );
}