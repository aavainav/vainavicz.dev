import React, { useContext } from "react";
import { useService } from "@common/react";

import { IInjectedResult, AsyncResultContext } from "@common/ui/dist/components/async-loader";
import CNavTab from "@common/ui/dist/components/nav-tabs";
import CPage from "@common/ui/dist/components/page";
import CPageContent from "@common/ui/dist/components/page/page-content";
import CPageHeader from "@common/ui/dist/components/page/page-header";

import { ReportModel } from "../models";
import { INavTabService } from "../services/nav-tab";

export default function ReportDetails(): React.JSX.Element {
    const asyncContext = useContext<IInjectedResult<ReportModel> | undefined>(AsyncResultContext);
    const navTabService = useService<INavTabService>(INavTabService);
    
    return (
        <CPage>
            <CPageHeader title="Report" subtitle="Use this page for any report related support." />
            <CPageContent>
                <CNavTab 
                    id="workbench-nav-tabs"
                    style="tabs"
                    pairs={Array.from(navTabService.getTabs())}
                    props={asyncContext?.result}
                />
            </CPageContent>
        </CPage>
    );
}