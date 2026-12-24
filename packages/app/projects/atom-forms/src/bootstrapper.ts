import { IModuleBootstrapper } from "@app/workbench";

/** The atom-forms project's lazy import. */
export const bootstrapper: IModuleBootstrapper = () => import("./module").then(module => module.AtomFormsProjectModule);
