import React, { useState } from "react";
import { Outlet } from "react-router";
import { useService } from "@common/react";
import CContainer from "@common/ui/dist/components/container";
import CSearchInput from "@common/ui/dist/components/search-input";
import CSidebar from "@common/ui/dist/components/sidebar";

import ModalHost from "./modal-host";

import { IAreaService } from "../services/area";
//import { IModalService } from "../services/modal";

interface IWorkbenchState {
    /** The search value used to find the currently supported item in the workbench. */
    searchValue: string;
}

/** The workbench component */
export default function Workbench(): React.JSX.Element {
    const areaService = useService<IAreaService>(IAreaService);
    const [workbenchState, setWorkbenchState] = useState<IWorkbenchState>({ searchValue: "" });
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

    // TODO: create a type for the returned items.
    const getItems = (): Array<any> => {
        const items = areaService.getMenus()
            .map(menu => ({
                icon: menu.icon,
                label: menu.title,
                path: (menu.href || menu.route?.path)! 
            }));

        return items;
    };

    const onKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();

            onSubmit();
        }
    };

    const onSubmit = (event?: React.SubmitEvent<HTMLFormElement>) => {
        if (event) event.preventDefault();
        
        const value = workbenchState.searchValue;
        
        if (!value.trim()) return;
        
        setWorkbenchState({ searchValue: "" });
    };

    const onValueChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
        setWorkbenchState({ searchValue: event.target.value });
    };

    return (
        <div id="workbench" className="d-flex flex-row">
            <ModalHost />
            <CSidebar items={getItems()} />
            <CSearchInput
                id="workbench-search-input"
                placeholder="Search..."
                rows={1}
                value={workbenchState.searchValue}
                onKeyDown={onKeyDown}
                onSubmit={onSubmit}
                onValueChange={onValueChange}
            />
            <CContainer>
                <Outlet></Outlet>
            </CContainer>
        </div>
    );
}