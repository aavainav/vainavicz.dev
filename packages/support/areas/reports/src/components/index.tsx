import React, { useState } from "react";
import { ISearchReport } from "@api/ethos";
import { CGrid } from "@common/ui/dist/components/grid";

import { ReportSearch } from "./search";
import ReportSearchResults from "./search/results";

export default function ReportOverview(): React.JSX.Element {
    const [searchResults] = useState<Array<ISearchReport> | undefined>(undefined);

    return (
        <CGrid orientation="vertical" type="fluid">
            <CGrid.Row>
                <CGrid.Column auto>
                    <ReportSearch />
                </CGrid.Column>
                <CGrid.Column>
                    <ReportSearchResults results={searchResults} />
                </CGrid.Column>
            </CGrid.Row>    
        </CGrid>
    );
}