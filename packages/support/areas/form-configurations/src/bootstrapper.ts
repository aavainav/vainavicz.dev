import { IModuleBootstrapper } from "@support/workbench";

export const bootstrapper: IModuleBootstrapper = () => () => import(/* webpackChunkName: "form-configuration" */ "./module").then(module => module.FormConfigurationModule);