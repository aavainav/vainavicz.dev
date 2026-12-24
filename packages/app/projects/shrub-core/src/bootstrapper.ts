import { IModuleBootstrapper } from "@common/module-loader";

/** The shrub-core project's module: its name, and its lazy import. */
export const bootstrapper: IModuleBootstrapper = {
    name: "project-shrub-core",
    load: () => import("./module").then(module => module.ShrubCoreProjectModule)
};
