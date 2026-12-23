import { IModuleBootstrapper } from "@app/workbench";

export const bootstrapper: IModuleBootstrapper = controlPanel => controlPanel.ifOn("project-records-bot", () => import("./module").then(module => module.RecordsBotProjectModule));
