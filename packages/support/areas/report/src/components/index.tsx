import React from "react";
import { CContainer } from "@common/ui/dist/components/container";
import { CGrid } from "@common/ui/dist/components/grid";

import { ReportSearch } from "./search";

export default function ReportOverview(): React.JSX.Element {
    return (
        <CContainer type="fluid" fill>
            <CGrid>
                <CGrid.Row>
                    <CGrid.Column>
                        <ReportSearch />
                    </CGrid.Column>
                </CGrid.Row>
            </CGrid>
        </CContainer>
    );
}