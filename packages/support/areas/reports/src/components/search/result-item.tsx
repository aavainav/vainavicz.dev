import { NavLink } from "react-router";
import { ISearchReport, ReportStatus } from "@api/ethos";
import { CIcon } from "@common/ui/dist/components/icon";
import { CTooltip } from "@common/ui/dist/components/tooltip";

import { getStateAbbreviation } from "../../utils/us-states";

interface IReportSearchResultItemProps {
    readonly item: ISearchReport;
}

function getReportStatusIcon(status: ReportStatus): string {
    const icons: Record<ReportStatus, string> = {
        [ReportStatus.draft]: "pen",
        [ReportStatus.inProgress]: "hourglass-split",
        [ReportStatus.approved]: "clipboard-check",
        [ReportStatus.rejected]: "clipboard2-x",
        [ReportStatus.accepted]: "check-circle",
        [ReportStatus.inReview]: "times-circle",
        [ReportStatus.archived]: "archive",
        [ReportStatus.voided]: "ban",
        [ReportStatus.issued]: "file-earmark-check",
    };

    return icons[status] || "question-circle";
}

/** Defines the report search result item component. */
export default function ReportSearchResultItem({ item }: IReportSearchResultItemProps): React.JSX.Element {
    return (
        <div className="report-search-item d-flex align-items-center">
            <div className="me-4 text-muted">
                <CTooltip text={`Status: ${item.status}`} placement="top">
                    <CIcon icon={getReportStatusIcon(item.status)} />
                </CTooltip>
            </div>
            <div className="d-flex align-items-center justify-content-between w-100">
                <div>
                    <span>{item.reportIdentifier}</span>
                    <span>{item.incidentStreet}</span>
                    <span>{item.incidentCity}</span>
                </div>
                <CTooltip text="View" placement="top">
                    <NavLink to={`/report/${getStateAbbreviation(item.incidentState)}/${item.formId}`}>
                        <CIcon icon="chevron-right" />
                    </NavLink>
                </CTooltip>
            </div>
        </div>
    );
}