import { IModuleBootstrapper } from "@app/workbench";

export const bootstrapper: IModuleBootstrapper = controlPanel => controlPanel.ifOn("project-atom-forms", () => import("./module").then(module => module.AtomFormsProjectModule));
