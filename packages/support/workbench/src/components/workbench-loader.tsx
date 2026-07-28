import { redirect } from "react-router";
import { ISessionManager } from "../services";

/** 
 * Defines the workbench loader component. The loader component handles authenticating the user
 * and loading any workbench settings before rendering the workbench.
 */
export function loadWorkbench(sessionManager: ISessionManager): void {
    if (!sessionManager.currentSession) {
        redirect("/login");
    }
}