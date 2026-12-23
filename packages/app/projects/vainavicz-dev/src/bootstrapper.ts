import { IModuleBootstrapper } from "@app/workbench";

/** The vainavicz-dev project's lazy import, while the control panel has it on. */
export const bootstrapper: IModuleBootstrapper = controlPanel => controlPanel.ifOn("project-vainavicz-dev", () => import("./module").then(module => module.VainaviczDevProjectModule));
