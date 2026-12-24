import { IModuleBootstrapper } from "@common/module-loader";

/** The atom-forms project's module: its name, and its lazy import. */
export const bootstrapper: IModuleBootstrapper = {
    name: "project-atom-forms",
    load: () => import("./module").then(module => module.AtomFormsProjectModule)
};
