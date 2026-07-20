import { IModuleBootstrapper } from "@support/workbench";

export const bootstrapper: IModuleBootstrapper = () => () => import(/* webpackChunkName: "user" */ "./module").then(module => module.UserModule);