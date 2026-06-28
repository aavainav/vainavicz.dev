import React from "react";
import CContainer from "@core/ui/dist/components/container";
import CNavTabs from "@core/ui/dist/components/nav-tabs";
import CPanel from "@core/ui/dist/components/nav-tabs/panel";
import CTab from "@core/ui/dist/components/nav-tabs/tab";
import { General } from "@support/general";

import { IWorkbenchModel } from "../models";

interface IWorkbenchProps {
    model: IWorkbenchModel;
}

interface IWorkbenchState {
}

export default class Workbench extends React.Component<IWorkbenchProps, IWorkbenchState> {
    render() {
        return (
            <CContainer>
                <CNavTabs style="tabs">
                    <CTab title="Tab 1" active />
                    <CTab title="Tab 2" />
                    <CTab title="Tab 3" />
                    <CPanel active>
                        <h1>Tab 1 Content</h1>
                        <General />
                    </CPanel>
                    <CPanel>
                        <h1>Tab 2 Content</h1>
                        <p>This is the content for Tab 2.</p>
                    </CPanel>
                    <CPanel>
                        <h1>Tab 3 Content</h1>
                        <p>This is the content for Tab 3.</p>
                    </CPanel>
                </CNavTabs>
            </CContainer>
        );
    }
}