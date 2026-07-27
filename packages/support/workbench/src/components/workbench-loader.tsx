import React from "react";
import { useService } from "@common/react";

import Workbench from "./workbench";
import { INavigationService, ISessionManager } from "../services";

/** 
 * Defines the workbench loader component. The loader component handles authenticating the user
 * and loading any workbench settings before rendering the workbench.
 */
export default function WorkbenchLoader(): React.JSX.Element {
    const sessionManager = useService<ISessionManager>(ISessionManager);
    const navigationService = useService<INavigationService>(INavigationService);

    // If there is no current session, re-route to login.
    if (!sessionManager.currentSession) {
        navigationService.navigateTo("/login", { replace: true });
    }

    // Otherwise render the workbench.
    return <Workbench />;
}