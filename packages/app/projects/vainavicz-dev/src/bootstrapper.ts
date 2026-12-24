import { IModuleBootstrapper } from "@app/workbench";

/** The vainavicz-dev project's lazy import. */
export const bootstrapper: IModuleBootstrapper = () => import("./module").then(module => module.VainaviczDevProjectModule);
