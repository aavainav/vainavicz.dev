import { IModuleBootstrapper } from "@app/workbench";

/** The control panel project's lazy import. It never asks the control panel, so the panel can't switch itself off and leave the visitor no way back. */
export const bootstrapper: IModuleBootstrapper = () => () => import("./module").then(module => module.ControlPanelProjectModule);
