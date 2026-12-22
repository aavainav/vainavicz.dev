import { IModuleBootstrapper } from "@app/workbench";

// never asks the control panel, so the panel can't switch itself off and leave the visitor no way back
export const bootstrapper: IModuleBootstrapper = () => () => import("./module").then(module => module.ControlPanelProjectModule);
