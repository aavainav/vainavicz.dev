import { IModuleBootstrapper } from "@app/workbench";

/** The atom-workbench project's lazy import, while the control panel has it on. */
export const bootstrapper: IModuleBootstrapper = controlPanel => controlPanel.ifOn("project-atom-workbench", () => import("./module").then(module => module.AtomWorkbenchProjectModule));
