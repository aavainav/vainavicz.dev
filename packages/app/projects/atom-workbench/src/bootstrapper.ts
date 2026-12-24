import { IModuleBootstrapper } from "@common/module-loader";

/** The atom-workbench project's module: its name, and its lazy import. */
export const bootstrapper: IModuleBootstrapper = {
    name: "project-atom-workbench",
    load: () => import("./module").then(module => module.AtomWorkbenchProjectModule)
};
