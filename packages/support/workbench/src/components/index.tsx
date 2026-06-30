import React from "react";
import CContainer from "@core/ui/dist/components/container";
import CNavTabs from "@core/ui/dist/components/nav-tabs";
import CPage from "@core/ui/dist/components/page";
import CPageContent from "@core/ui/dist/components/page/page-content";
import CPageHeader from "@core/ui/dist/components/page/page-header";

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
                    <CPageHeader title="Support" subtitle="Use the tabs below to "></CPageHeader>
                    <CPageContent>
                        <CNavTabs 
                            id="workbench-nav-tabs" 
                            style="tabs"
                            pairs={[]} />
                    </CPageContent>
                </CPage>
            </CContainer>
        );
    }
}