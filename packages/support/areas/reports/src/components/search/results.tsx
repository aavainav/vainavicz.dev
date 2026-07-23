import React from "react";
import { ISearchReport } from "@api/ethos";
import { CListGroup } from "@common/ui/dist/components/list-group";
import { useService } from "@common/react";
import { INavigationService } from "@support/workbench";
import ReportSearchResultItem from "./result-item";

interface IReportSearchResultsProps {
    readonly results?: Array<ISearchReport>;
}



export default function ReportSearchResults({ results }: IReportSearchResultsProps): React.JSX.Element {
    const navigation = useService<INavigationService>(INavigationService);

    const handleClick = (to: string): void => navigation.navigateTo(`/report/${to}`);

    if (!results) {
        return (<p>Use the search panel on the left to search for reports.</p>);
    }

    return (
        <CListGroup type="flush">
            {results && results.length > 0 ? (
                results.map((report) => (
                    <CListGroup.Item 
                        key={report.reportIdentifier} 
                        onClick={() => handleClick(report.reportIdentifier)}
                    >
                        <ReportSearchResultItem item={report} />
                    </CListGroup.Item>
            ))
            ) : (
                <p>No results were returned from the search.</p>
            )}
        </CListGroup>
    );
}