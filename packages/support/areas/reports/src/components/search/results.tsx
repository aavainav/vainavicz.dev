import React from "react";

import { CListGroup } from "@common/ui/dist/components/list-group";
import { useService } from "@common/react";
import { INavigationService } from "@support/workbench";

interface IReportSearchResultsProps {
    readonly results: any[];
}

export default function ReportSearchResults({ results }: IReportSearchResultsProps): React.JSX.Element {
    const navigation = useService<INavigationService>(INavigationService);

    const handleClick = (to: string): void => navigation.navigateTo(`/report/${to}`);

    return (
        <CListGroup type="flush">
            {results && results.map((result) => <CListGroup.Item onClick={() => handleClick("1")}></CListGroup.Item>)}

            <CListGroup.Item onClick={() => handleClick("1")}>Item 1</CListGroup.Item>
            <CListGroup.Item onClick={() => handleClick("2")}>Item 2</CListGroup.Item>
            <CListGroup.Item onClick={() => handleClick("3")}>Item 3</CListGroup.Item>
        </CListGroup>
    );
}