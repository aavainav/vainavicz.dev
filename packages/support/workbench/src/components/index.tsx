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
    activeTabIndex: number;
}

/** The workbench component */
export default class Workbench extends React.Component<IWorkbenchProps, IWorkbenchState> {
    state: IWorkbenchState = {
        activeTabIndex: 0,
    };

    private handleTabSelect = (index: number) => {
        this.setState({ activeTabIndex: index });
    };

    render() {
        const { activeTabIndex } = this.state;

        return (
            <CContainer>
                <CPage>
                    <CPageHeader title="Title" subtitle="This is a subtitle"></CPageHeader>
                    <CPageContent>
                        <CNavTabs id="workbench-nav-tabs" style="tabs" activeTabIndex={activeTabIndex} onTabSelect={this.handleTabSelect}>
                            <CTab id="general-tab" title="General" />
                            <CTab id="south-carolina-tab" title="SC" />
                            <CTab id="tbd-tab" title="TBD" disabled />
                        </CNavTabs>
                        <CTabPaneContent>
                            <CTabPane active={activeTabIndex === 0}><General title="General" subtitle="Use this tab for general related support." /></CTabPane>
                            <CTabPane active={activeTabIndex === 1}><SouthCarolina title="South Carolina" subtitle="Use this tab for south carolina related support." /></CTabPane>
                            <CTabPane active={activeTabIndex === 2}><p>TBD</p></CTabPane>
                        </CTabPaneContent>
                    </CPageContent>
                </CPage>
            </CContainer>
        );
    }
}