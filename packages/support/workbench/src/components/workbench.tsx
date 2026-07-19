import React from "react";
import { Outlet } from "react-router";
import { CContainer } from "@common/ui/dist/components/container";

import { ModalManager } from "./modal";
import { Search } from "./search";
import { ToastManager } from "./toast/";

//import { IModalService } from "../services/modal";

/** The workbench component */
export default function Workbench(): React.JSX.Element {
    
    //const modalService = useService<IModalService>(IModalService);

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
        <div id="workbench" className="d-flex flex-row align-items-center">
            <ToastManager />
            <ModalManager />
            <Search />
            <CContainer fill>
                <Outlet></Outlet>
            </CContainer>
        </div>
    );
}