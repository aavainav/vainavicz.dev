import { IModuleBootstrapper } from "@support/workbench";

export const bootstrapper: IModuleBootstrapper = () => () => import(/* webpackChunkName: "south-carolina" */ "./module").then(m => m.SouthCarolinaModule);