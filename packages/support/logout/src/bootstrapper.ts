import { IModuleBootstrapper } from "@support/workbench";

export const bootstrapper: IModuleBootstrapper = () => () => import(/* webpackChunkName: "logout" */ "./module").then(module => module.LogoutModule);