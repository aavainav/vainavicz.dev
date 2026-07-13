import React from "react";
import { Outlet } from "react-router";
import CContainer from "@common/ui/dist/components/container";

import ModalHost from "./modal-host";
import { SearchModel } from "../models/search";
import Search from "./search";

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
        <div id="workbench" className="d-flex flex-row">
            <ModalHost />
            <Search model={SearchModel.create()} />
            <CContainer>
                <Outlet></Outlet>
            </CContainer>
        </div>
    );
}