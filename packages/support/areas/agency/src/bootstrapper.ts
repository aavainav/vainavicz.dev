import { IModuleBootstrapper } from "@support/workbench";

export const bootstrapper: IModuleBootstrapper = () => () => import(/* webpackChunkName: "agency" */ "./module").then(module => module.AgencyModule);