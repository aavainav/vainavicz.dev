import { IModuleBootstrapper } from "@app/workbench";

/** The records-bot project's lazy import. */
export const bootstrapper: IModuleBootstrapper = () => import("./module").then(module => module.RecordsBotProjectModule);
