import { IModuleBootstrapper } from "@app/workbench";

/** The atom-forms project's lazy import, while the control panel has it on. */
export const bootstrapper: IModuleBootstrapper = controlPanel => controlPanel.ifOn("project-atom-forms", () => import("./module").then(module => module.AtomFormsProjectModule));
