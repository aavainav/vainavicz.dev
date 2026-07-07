import React from "react";

import CNavTab from "@common/ui/dist/components/nav-tabs";
import CPage from "@common/ui/dist/components/page";
import CPageContent from "@common/ui/dist/components/page/page-content";
import CPageHeader from "@common/ui/dist/components/page/page-header";
import { useService } from "@common/react";
import { INavTabService } from "../services/nav-tab";

/* interface IReportProps {
    readonly title?: string;
    readonly subtitle?: string;
    readonly currentReport: ReportModel;
} */

export default function Report(): React.JSX.Element {
    const navTabService = useService<INavTabService>(INavTabService);

    return (
        <CPage>
            <CPageHeader title="Report" subtitle="Use this page for any report related support." />
            <CPageContent>
                <CNavTab 
                    id="workbench-nav-tabs"
                    style="tabs"
                    pairs={Array.from(navTabService.getTabs())}
                />
            </CPageContent>
        </CPage>
    );
}