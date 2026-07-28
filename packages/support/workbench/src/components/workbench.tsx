import React from "react";
import { Outlet } from "react-router";
import { useService } from "@common/react";
import { CContainer } from "@common/ui/dist/components/container";

import { IAreaService, IWorkbenchMenu } from "../services/area";

import { ModalManager } from "./modal";
import { ISidebarItem, Sidebar } from "./navigation";
import { ToastManager } from "./toast/";
import { } from "./navigation/sidebar-item";
import { Settings } from "./settings";

//import { IModalService } from "../services/modal";

function toSidebarItem(menu: IWorkbenchMenu): ISidebarItem {
    return {
        icon: menu.icon,
        label: menu.title,
        path: menu.route.path ?? ""
    }
}

/** The workbench component */
export default function Workbench(): React.JSX.Element {
    const areaService = useService<IAreaService>(IAreaService);
    
    const menuItems = areaService.getMenus().map(menu => (toSidebarItem(menu)));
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
            <CContainer orientation="horizontal" type="fluid" gutters={false} fill>
                <Sidebar>
                    {menuItems && menuItems.map((item, index) => {
                        return <Sidebar.Item key={index} item={item} />
                    })}
                </Sidebar>
                <Settings />
                <Outlet></Outlet>
            </CContainer>
        </div>
    );
}