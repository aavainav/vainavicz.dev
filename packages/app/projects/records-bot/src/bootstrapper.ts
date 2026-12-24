import { IModuleBootstrapper } from "@common/module-loader";

/** The records-bot project's module: its name, and its lazy import. */
export const bootstrapper: IModuleBootstrapper = {
    name: "project-records-bot",
    load: () => import("./module").then(module => module.RecordsBotProjectModule)
};
