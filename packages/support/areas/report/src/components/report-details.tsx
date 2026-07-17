import React from "react";
import { useService } from "@common/react";

import CNavTab from "@common/ui/dist/components/nav-tabs";
import CPage from "@common/ui/dist/components/page";
import CPageContent from "@common/ui/dist/components/page/page-content";
import CPageHeader from "@common/ui/dist/components/page/page-header";

import { INavTabService } from "../services/nav-tab";

export default function ReportDetails(): React.JSX.Element {
    const navTabService = useService<INavTabService>(INavTabService);
    
    const tabs = Array.from(navTabService.getTabs());

    return (
        <CPage>
            <CPageHeader title="Report" subtitle="Use this page for any report related support." />
            <CPageContent>
                <CNavTab 
                    id="workbench-nav-tabs"
                    defaultTab={tabs[0].tab.name}              
                    pairs={tabs}
                    style="tabs"
                />
            </CPageContent>
        </CPage>
    );
}