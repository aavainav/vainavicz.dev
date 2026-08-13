import { IModuleBootstrapper } from "@support/workbench";

export const bootstrapper: IModuleBootstrapper = () => () => import(/* webpackChunkName: "form" */ "./module").then(module => module.FormModule);