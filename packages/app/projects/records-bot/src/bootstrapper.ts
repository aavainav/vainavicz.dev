import { IModuleBootstrapper } from "@app/workbench";

/** The records-bot project's lazy import, while the control panel has it on. */
export const bootstrapper: IModuleBootstrapper = controlPanel => controlPanel.ifOn("project-records-bot", () => import("./module").then(module => module.RecordsBotProjectModule));
