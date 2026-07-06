import React from "react";
import { Outlet } from "react-router";
//import { useService } from "@common/react";
import CContainer from "@common/ui/dist/components/container";

import ModalHost from "./modal-host";
import SideBar from "./side-bar";

//import { IWorkbenchModel } from "../models";
//import { IModalService } from "../services/modal";

/* interface IWorkbenchProps {
    model: IWorkbenchModel;
} */

/** The workbench component */
export default function Workbench(): React.JSX.Element {
    //const modalService = useService<IModalService>(IModalService);

    //const [currentReport, setCurrentReport] = useState<ReportModel | undefined>(undefined);

    /* const handleOpenModal = () => {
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
    }; */

    return (
        <div id="workbench">
            <ModalHost />
            <SideBar />
            <CContainer>
                {/* <Search model={SearchModel.create({ reportIdentifier: "" })} setCurrentReport={setCurrentReport} /> */}
                <h1>Workbench</h1>
                <Outlet></Outlet>
            </CContainer>
        </div>
    );
}