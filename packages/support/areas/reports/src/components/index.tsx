import React from "react";
import { CGrid } from "@common/ui/dist/components/grid";

import { ReportSearch } from "./search";

export default function ReportOverview(): React.JSX.Element {
    return (
        <CGrid orientation="vertical">
            <CGrid.Row>
                <CGrid.Column>
                    <ReportSearch />
                </CGrid.Column>
                <CGrid.Column>
                    
                </CGrid.Column>
            </CGrid.Row>    
        </CGrid>
    );
}