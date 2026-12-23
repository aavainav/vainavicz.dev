import { IModuleBootstrapper } from "@app/workbench";

/** The shrub-core project's lazy import, while the control panel has it on. */
export const bootstrapper: IModuleBootstrapper = controlPanel => controlPanel.ifOn("project-shrub-core", () => import("./module").then(module => module.ShrubCoreProjectModule));
