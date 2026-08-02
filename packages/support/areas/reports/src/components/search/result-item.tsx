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
    };

    return icons[status] || "question-circle";
}

/** Defines the report search result item component. */
export default function ReportSearchResultItem({ item }: IReportSearchResultItemProps): React.JSX.Element {
    return (
        <div className="report-search-item d-flex align-items-center">
            <div className="me-4 text-muted">
                <CTooltip text={`Status: ${item.status}`} placement="top">
                    <CIcon icon={getReportStatusIcon(item.status)} size="sm" />
                </CTooltip>
            </div>
            <div className="d-flex align-items-center justify-content-between w-100">
                <CGrid>
                    <CGrid.Row>
                        <CGrid.Column>
                            <h6>Author</h6>
                            <span>{item.author}</span>
                        </CGrid.Column>
                        <CGrid.Column>
                            <h6>Report Identifier</h6>
                            <span>{item.reportIdentifier}</span>
                            <span>{item.formId}</span>
                            <span>{item.formInstanceId}</span>
                        </CGrid.Column>
                        <CGrid.Column>
                            <h6>Location</h6>
                            <span>{item.incidentStreet}</span>
                            <span>{`${item.incidentCity}, ${item.incidentState}`}</span>
                            <span>{item.incidentCounty}</span>
                        </CGrid.Column>
                        <CGrid.Column>
                            <h6>Location</h6>
                            <span>{item.incidentStreet}</span>
                            <span>{`${item.incidentCity}, ${item.incidentState}`}</span>
                            <span>{item.incidentCounty}</span>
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