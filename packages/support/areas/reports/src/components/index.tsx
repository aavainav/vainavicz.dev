import React, { useState } from "react";
import { ISearchReport } from "@api/ethos";
import { useService } from "@common/react";
import { CGrid } from "@common/ui/dist/components/grid";
import { IToastService } from "@support/workbench";

import { ReportSearch } from "./search";
import { ReportSearchResults } from "./search/search-results";

import { IReportService, ISearchOptions } from "../services";

export default function ReportSearchOverview(): React.JSX.Element {
    const reportService = useService<IReportService>(IReportService);
    const toastService = useService<IToastService>(IToastService);

    const [searchResults, setSearchResults] = useState<Array<ISearchReport> | undefined>(undefined);

    const handleSearch = async (options: ISearchOptions) => {
        const response = await reportService.searchReport(options);

        if (!response.success && response.error) {
            toastService.showToast({ title: "Error", message: response.error, type: "danger" });
        }

        setSearchResults(response.result);
    }

    return (
        <CGrid type="fluid" fill>
            <CGrid.Row fill>
                <CGrid.Column auto>
                    <ReportSearch onSearch={handleSearch} />
                </CGrid.Column>
                <CGrid.Column>
                    <ReportSearchResults results={searchResults} />
                </CGrid.Column>
            </CGrid.Row>    
        </CGrid>
    );
}