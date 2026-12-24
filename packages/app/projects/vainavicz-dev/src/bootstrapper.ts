import { IModuleBootstrapper } from "@common/module-loader";

/** The vainavicz-dev project's module: its name, and its lazy import. */
export const bootstrapper: IModuleBootstrapper = {
    name: "project-vainavicz-dev",
    load: () => import("./module").then(module => module.VainaviczDevProjectModule)
};
