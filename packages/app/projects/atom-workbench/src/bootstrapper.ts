import { IModuleBootstrapper } from "@app/workbench";

export const bootstrapper: IModuleBootstrapper = controlPanel => controlPanel.ifOn("project-atom-workbench", () => import("./module").then(module => module.AtomWorkbenchProjectModule));
