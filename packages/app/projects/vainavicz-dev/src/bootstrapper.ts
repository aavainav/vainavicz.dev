import { IModuleBootstrapper } from "@app/workbench";

export const bootstrapper: IModuleBootstrapper = controlPanel => controlPanel.ifOn("project-vainavicz-dev", () => import("./module").then(module => module.VainaviczDevProjectModule));
