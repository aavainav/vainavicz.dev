import { IModuleBootstrapper } from "@common/module-loader";

/** Loads vainavicz.dev's module in a chunk of its own. */
export const bootstrapper: IModuleBootstrapper = {
    name: "vainavicz-dev",
    load: () => import("./module").then(module => module.VainaviczDevModule)
};
