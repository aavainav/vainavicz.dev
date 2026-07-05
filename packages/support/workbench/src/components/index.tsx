import React, { useState } from "react";
import { useService } from "@common/react";
import CButton from "@common/ui/dist/components/button";
import CContainer from "@common/ui/dist/components/container";
import CNavTabs from "@common/ui/dist/components/nav-tabs";
import CPage from "@common/ui/dist/components/page";
import CPageContent from "@common/ui/dist/components/page/page-content";
import CPageHeader from "@common/ui/dist/components/page/page-header";

import ModalHost from "./modal-host";
import Search from "./search";

import { IWorkbenchModel } from "../models";
import { ReportModel } from "../models/report";
import { SearchModel } from "../../../search/src/models/search";
import { INavTabService } from "../../../report/src/services/nav-tab";
import { IModalService } from "../services/modal";

interface IWorkbenchProps {
    model: IWorkbenchModel;
}

/** The workbench component */
export default function Workbench({ model }: IWorkbenchProps): React.JSX.Element {
    const navTabService = useService<INavTabService>(INavTabService);
    const modalService = useService<IModalService>(IModalService);

    const [currentReport, setCurrentReport] = useState<ReportModel | undefined>(undefined);

    const handleOpenModal = () => {
        modalService.showModal({
            title: "Test modal",
            content: "This is a test modal opened from the workbench.",
            actions: [
                {
                    title: "Close",
                    primary: true,
                    invoke: async () => ({ result: true })
                }
            ],
            persistent: false
        });
    };

    return (
        <CContainer>
            <ModalHost />
            <Search model={SearchModel.create({ reportIdentifier: "" })} setCurrentReport={setCurrentReport} />
            <CPage>
                <CPageHeader title="Support" subtitle="Use the tabs below for ethos or state specific functionality."></CPageHeader>
                <CPageContent>
                    <CButton text="Open Modal" onClick={handleOpenModal} />
                    {currentReport ? (
                        <CNavTabs 
                            id="workbench-nav-tabs" 
                            style="tabs"
                            pairs={Array.from(navTabService.getTabs())} />
                    ) : (
                        <h1>No report was found.</h1>
                    )}
                </CPageContent>
            </CPage>
        </CContainer>
    );
}