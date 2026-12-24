import { IModuleBootstrapper } from "@app/workbench";

/** The shrub-core project's lazy import. */
export const bootstrapper: IModuleBootstrapper = () => import("./module").then(module => module.ShrubCoreProjectModule);
