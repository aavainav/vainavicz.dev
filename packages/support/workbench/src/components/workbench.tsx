import React from "react";
import { Outlet } from "react-router";
import { useService } from "@common/react";
import CContainer from "@common/ui/dist/components/container";
import CSearchInput from "@common/ui/dist/components/search-input";
import CSidebar from "@common/ui/dist/components/sidebar";

import ModalHost from "./modal-host";

//import { IWorkbenchModel } from "../models";
import { IAreaService } from "../services/area";
import { ICSidebarItem } from "@common/ui/dist/components/sidebar/sidebar-item";
//import { IModalService } from "../services/modal";

/* interface IWorkbenchProps {
    model: IWorkbenchModel;
} */

/** The workbench component */
export default function Workbench(): React.JSX.Element {
    const areaService = useService<IAreaService>(IAreaService);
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

    const getItems = (): Array<ICSidebarItem> => {
        const items = areaService.getMenus()
            .map(menu => ({
                icon: menu.icon,
                label: menu.title,
                path: (menu.href || menu.route?.path)! 
            }));

        return items;
    };

    return (
        <div id="workbench" className="d-flex flex-row">
            <ModalHost />
            <CSidebar items={getItems()} />
            <CSearchInput />
            <CContainer>
                {/* <Search model={SearchModel.create({ reportIdentifier: "" })} setCurrentReport={setCurrentReport} /> */}
                <Outlet></Outlet>
            </CContainer>
        </div>
    );
}