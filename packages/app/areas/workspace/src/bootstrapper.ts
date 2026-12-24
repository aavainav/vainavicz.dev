import { IModuleBootstrapper } from "@common/module-loader";

/** The workspace's module: its name, and its lazy import. */
export const bootstrapper: IModuleBootstrapper = {
    name: "workspace",
    load: () => import("./module").then(module => module.WorkspaceModule)
};
