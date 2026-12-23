import { IModuleBootstrapper } from "@app/workbench";

/** The workspace's lazy import. It never asks the control panel, so the workspace can't be switched off: every project needs it. */
export const bootstrapper: IModuleBootstrapper = () => () => import("./module").then(module => module.WorkspaceModule);
