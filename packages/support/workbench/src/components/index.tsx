import CContainer from "@core/ui/dist/components/container";
import CNavTabs from "@core/ui/dist/components/nav-tabs";
import CPage from "@core/ui/dist/components/page";
import CPageContent from "@core/ui/dist/components/page/page-content";
import CPageHeader from "@core/ui/dist/components/page/page-header";

import { IWorkbenchModel } from "../models";
import { useService } from "@core/react";
import { INavTabService } from "../services/nav-tab";

interface IWorkbenchProps {
    model: IWorkbenchModel;
}

/** The workbench component */
export default function Workbench({ model }: IWorkbenchProps) {
    const navTabService = useService<INavTabService>(INavTabService);

    return (
        <CContainer>
            <CPage>
                <CPageHeader title="Support" subtitle="Use the tabs below to "></CPageHeader>
                <CPageContent>
                    <CNavTabs 
                        id="workbench-nav-tabs" 
                        style="tabs"
                        pairs={Array.from(navTabService.getTabs())} />
                </CPageContent>
            </CPage>
        </CContainer>
    );
}