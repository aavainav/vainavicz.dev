import { IModuleBootstrapper } from "@app/workbench";

/** The workspace's lazy import. */
export const bootstrapper: IModuleBootstrapper = () => import("./module").then(module => module.WorkspaceModule);
