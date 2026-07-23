import { ISearchReport } from "@api/ethos";

interface IReportSearchResultItemProps {
    readonly item: ISearchReport;
}

export default function ReportSearchResultItem({ item }: IReportSearchResultItemProps): React.JSX.Element {
    return (
        <div className="report-search-item">
            <span>{item.reportIdentifier}</span>
            <span>{item.incidentStreet}</span>
            <span>{item.incidentCity}</span>
        </div>
    );
}