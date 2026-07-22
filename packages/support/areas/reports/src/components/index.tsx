import React from "react";
import { CGrid } from "@common/ui/dist/components/grid";

import { ReportSearch } from "./search";
import ReportSearchResults from "./search/results";

export default function ReportOverview(): React.JSX.Element {
    return (
        <CGrid orientation="vertical" type="fluid">
            <CGrid.Row>
                <CGrid.Column auto>
                    <ReportSearch />
                </CGrid.Column>
                <CGrid.Column>
                    <ReportSearchResults />
                </CGrid.Column>
            </CGrid.Row>    
        </CGrid>
    );
}