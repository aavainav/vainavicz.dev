import { IModuleBootstrapper } from "@support/workbench";

export const bootstrapper: IModuleBootstrapper = () => () => import(/* webpackChunkName: "ticket-number" */ "./module").then(module => module.TicketNumberModule);