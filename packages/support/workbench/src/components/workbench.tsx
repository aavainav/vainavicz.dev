import React, { useEffect, useState } from "react";
import { Outlet } from "react-router";
import { useService } from "@common/react";
import { CContainer } from "@common/ui/dist/components/container";

import { 
    IAreaService, 
    INavigationService, 
    ISessionManager, 
    IWorkbenchMenu 
} from "../services";

import { ModalManager } from "./modal";
import { ISidebarItem, Sidebar } from "./navigation";
import { ToastManager } from "./toast";
import { Toolbar } from "./toolbar";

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
    const navigationService = useService<INavigationService>(INavigationService);
    const sessionManager = useService<ISessionManager>(ISessionManager);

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

    // TODO: Move this to authorization service?
    const [isValidating, setIsValidating] = useState<boolean>(true);

    useEffect(() => {
        let isMounted = true;

        async function validateSession() {
            setIsValidating(true);
            try {
                await sessionManager.loadSession();
                const session = sessionManager.currentSession;

                if (!session) {
                    navigationService.navigateTo("/login", { replace: true });
                }
            } catch (error) {
                navigationService.navigateTo("/login", { replace: true });
            } finally {
                if (isMounted) {
                    setIsValidating(false);
                }
            }
        }

        validateSession();

        return () => {
            isMounted = false;
        };
    }, [navigationService.currentLocation, sessionManager, navigationService]);

    if (isValidating) {
        return <div>Validating session...</div>;
    }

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
                <div className="container-fluid overflow-y-auto">
                    <Toolbar />
                    <Outlet />
                </div>
            </CContainer>
        </div>
    );
}