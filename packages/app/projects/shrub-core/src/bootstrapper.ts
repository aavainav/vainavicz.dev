import { IModuleBootstrapper } from "@app/workbench";

export const bootstrapper: IModuleBootstrapper = controlPanel => controlPanel.ifOn("project-shrub-core", () => import("./module").then(module => module.ShrubCoreProjectModule));
