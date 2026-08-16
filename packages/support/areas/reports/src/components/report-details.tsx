import React from "react";

import { CContainer } from "@common/ui/dist/components/container";
import { CNavTab } from "@common/ui/dist/components/nav-tab";
import { CPage } from "@common/ui/dist/components/page";
import { CPageContent } from "@common/ui/dist/components/page/page-content";

import { ITabPanePair } from "../services";

interface IReportDetailsProps {
    /** A collection of tab/pane pairs to display in the nav tab component. */
    readonly tabs: Array<ITabPanePair<any>>;
}

export const ReportDetails = ({ tabs }: IReportDetailsProps): React.JSX.Element => {
    return (
        <CContainer>
            <CPage>
                <CPageContent>
                    <CNavTab 
                        id="report-details-nav-tab"
                        defaultTab={tabs[0]?.tab.name ?? ""}
                        pairs={tabs}
                        style="tabs"
                    />
                </CPageContent>
            </CPage>
        </CContainer>
    );
}