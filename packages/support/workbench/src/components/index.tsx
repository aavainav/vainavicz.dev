import React from "react";
import CContainer from "@core/ui/dist/components/container";
import CNavTabs from "@core/ui/dist/components/nav-tabs";
import CPage from "@core/ui/dist/components/page";
import CPageContent from "@core/ui/dist/components/page/page-content";
import CPageHeader from "@core/ui/dist/components/page/page-header";
import CTabPane from "@core/ui/dist/components/nav-tabs/tab-pane";
import CTabPaneContent from "@core/ui/dist/components/nav-tabs/tab-pane-content";
import CTab from "@core/ui/dist/components/nav-tabs/tab";
import { General } from "@support/general";
import { SouthCarolina } from "@support/south-carolina";

import { IWorkbenchModel } from "../models";

interface IWorkbenchProps {
    model: IWorkbenchModel;
}

interface IWorkbenchState {
}

/** The workbench component */
export default class Workbench extends React.Component<IWorkbenchProps, IWorkbenchState> {
    render() {
        return (
            <CContainer>
                <CPage>
                    <CPageHeader title="Title" subtitle="This is a subtitle"></CPageHeader>
                    <CPageContent>
                        <CNavTabs id="workbench-nav-tabs" style="tabs">
                            <CTab id="common-tab" title="Common" active />
                            <CTab id="south-carolina-tab" title="SC" />
                            <CTab id="tbd-tab" title="TBD" disabled />
                        </CNavTabs>
                        <CTabPaneContent>
                            <CTabPane active><General /></CTabPane>
                            <CTabPane><SouthCarolina /></CTabPane>
                            <CTabPane><p>TBD</p></CTabPane>
                        </CTabPaneContent>
                    </CPageContent>
                </CPage>
            </CContainer>
        );
    }
}