import { IModuleBootstrapper } from "@app/workbench";

export const bootstrapper: IModuleBootstrapper = () => () => import("./module").then(module => module.AtomWorkbenchProjectModule);
