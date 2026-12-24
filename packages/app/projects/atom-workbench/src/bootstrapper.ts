import { IModuleBootstrapper } from "@app/workbench";

/** The atom-workbench project's lazy import. */
export const bootstrapper: IModuleBootstrapper = () => import("./module").then(module => module.AtomWorkbenchProjectModule);
