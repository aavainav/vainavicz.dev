import React, { useContext } from "react";
import { useService } from "@common/react";

import { IInjectedResult, AsyncResultContext } from "@common/ui/dist/components/async-loader";
import CNavTab from "@common/ui/dist/components/nav-tabs";
import CPage from "@common/ui/dist/components/page";
import CPageContent from "@common/ui/dist/components/page/page-content";
import CPageHeader from "@common/ui/dist/components/page/page-header";

import { IReport } from "../models";
import { INavTabService } from "../services/nav-tab";

function getStateFromOri(id: string, ori: string): string {
    if (!ori) {
        throw new Error (`Report with form instance id: ${id} is missing their agency ori.`)
    }

    return ori.slice(0, 1);
}

export default function ReportDetails(): React.JSX.Element {
    const asyncContext = useContext<IInjectedResult<IReport> | undefined>(AsyncResultContext);
    const navTabService = useService<INavTabService>(INavTabService);
    
    const stateAbbr = getStateFromOri(
        asyncContext?.result.id ?? "", 
        asyncContext?.result.agencyOri ?? "");

    // Use the state abbreviation from the report's agency ori to get the filtered list of tabs.
    const tabs = Array.from(navTabService.getTabs(stateAbbr));

    // Inject the report details into the tabs.
    tabs.forEach((tab) => {
        // props is readonly so this will bypass the compiler to allow setting it here.
        (tab.pane as any).props = {
            report: asyncContext?.result
        };
    });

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