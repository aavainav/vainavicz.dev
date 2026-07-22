import React, { useContext } from "react";
import { useService } from "@common/react";

import { IInjectedResult, CAsyncResultContext } from "@common/ui/dist/components/async-loader";
import { CNavTab } from "@common/ui/dist/components/nav-tab";
import { CPage } from "@common/ui/dist/components/page";
import { CPageContent } from "@common/ui/dist/components/page/page-content";
import { CPageHeader } from "@common/ui/dist/components/page/page-header";

import { IReport } from "../models";
import { INavTabService } from "../services/nav-tab";
//import { getStateFromOri } from "../utils/ori";

export default function ReportDetails(): React.JSX.Element {
    const asyncContext = useContext<IInjectedResult<IReport> | undefined>(CAsyncResultContext);
    const navTabService = useService<INavTabService>(INavTabService);
    
    // TODO: add a loader?
    if (!asyncContext?.result) return <div />;

    //const stateAbbr = getStateFromOri(asyncContext?.result.id, asyncContext?.result.agencyOri);
    const stateAbbr = "sc";

    // Use the state abbreviation from the report's agency ori to get the filtered list of tabs.
    const tabsWithProps = navTabService.getTabs(stateAbbr).map((tab) => ({
        ...tab,
        pane: {
            ...tab.pane,
            props: {
                ...tab.pane.props,
                report: asyncContext?.result
            }
        }
    }));

    return (
        <CPage>
            <CPageHeader title="Report" subtitle="Use this page for any report related support." />
            <CPageContent>
                <CNavTab 
                    id="workbench-nav-tabs"
                    defaultTab={tabsWithProps[0].tab.name}
                    pairs={tabsWithProps}
                    style="tabs"
                />
            </CPageContent>
        </CPage>
    );
}