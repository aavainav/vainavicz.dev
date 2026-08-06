import { NavLink } from "react-router";
import { ISearchReport } from "@api/ethos";
import { CGrid } from "@common/ui/dist/components/grid";
import { CIcon } from "@common/ui/dist/components/icon";
import { CTooltip } from "@common/ui/dist/components/tooltip";

import { getStateAbbreviation } from "../../utils/us-states";

interface IReportSearchResultItemProps {
    readonly item: ISearchReport;
}

/** Gets the appropriate icon for the items status, if no status is found, return a question mark. */
function getReportStatusIcon(status: string): string {
    const icons: Record<string, string> = {
        ["Draft"]: "pen",
        ["InProgress"]: "hourglass-split",
        ["Approved"]: "clipboard-check",
        ["Rejected"]: "clipboard2-x",
        ["Accepted"]: "check-circle",
        ["InReview"]: "times-circle",
        ["Archived"]: "archive",
        ["Coided"]: "ban",
        ["Issued"]: "file-earmark-check",
        // This is how it is spelled in ethos.
        ["SuccessfullyTransfered"]: "check2-circle"
    };

    return icons[status] || "question-circle";
}

/** Defines the report search result item component. */
export default function ReportSearchResultItem({ item }: IReportSearchResultItemProps): React.JSX.Element {
    return (
        <div className="report-search-item d-flex align-items-center">
            <div className="me-4 text-muted">
                <CTooltip text={`Status: ${item.status}`} placement="top">
                    <div className="bg-light rounded-circle p-2">
                        <CIcon icon={getReportStatusIcon(item.status)} size="sm" />
                    </div>
                </CTooltip>
            </div>
            <div className="d-flex align-items-center justify-content-between w-100">
                <CGrid>
                    <CGrid.Row>
                        <CGrid.Column>
                            <h6 className="fw-light">Report Identifier(s)</h6>
                            <small className="fw-bold text-secondary">{item.reportIdentifier}</small><br />
                            <small className="fw-bold text-secondary">{item.formId}</small><br />
                            <small className="fw-bold text-secondary">{item.formInstanceId}</small>
                        </CGrid.Column>
                        <CGrid.Column>
                            <h6 className="fw-light">Author</h6>
                            <small className="fw-bold text-secondary">{item.author}</small>
                        </CGrid.Column>
                        <CGrid.Column>
                            <h6 className="fw-light">Location</h6>
                            <small className="fw-bold text-secondary">{item.incidentStreet}</small>
                            <small className="fw-bold text-secondary">{`${item.incidentCity}, ${item.incidentState}`}</small>
                            <small className="fw-bold text-secondary">{item.incidentCounty}</small>
                        </CGrid.Column>
                        <CGrid.Column>
                            <h6 className="fw-light">Location</h6>
                            <small className="fw-bold text-secondary">{item.incidentStreet}</small>
                            <small className="fw-bold text-secondary">{`${item.incidentCity}, ${item.incidentState}`}</small>
                            <small className="fw-bold text-secondary">{item.incidentCounty}</small>
                        </CGrid.Column>
                    </CGrid.Row>
                </CGrid>
                <CTooltip text="View" placement="top">
                    <NavLink to={`/report/${getStateAbbreviation(item.incidentState)}/${item.formId}`}>
                        <CIcon icon="chevron-right" size="sm" />
                    </NavLink>
                </CTooltip>
            </div>
        </div>
    );
}