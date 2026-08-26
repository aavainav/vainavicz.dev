import { IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration } from "@shrub/core";
import { IWorkbenchConfiguration, WorkbenchModule } from "@support/workbench";
import { ITicketNumberService, TicketNumberService } from "./services";

export class TicketNumberModule implements IModule {
    readonly name = "ticket-numbers";
    readonly dependencies = [WorkbenchModule];

    initialize({ settings }: IModuleInitializer): void {
        //settings.bindToOptions(ITicketNumberOptions);
    }

    configureServices(registration: IServiceRegistration): void {
        registration.register<ITicketNumberService, TicketNumberService>(ITicketNumberService, TicketNumberService);
    }

    configure({ config }: IModuleConfigurator): void {
        const workbench = config.get<IWorkbenchConfiguration>(IWorkbenchConfiguration);
        workbench.registerArea({
            name: "ticket-numbers",
            menu: {
                icon: "123",
                title: "Ticket Numbers",
                subtitle: "View agency ticket numbers",
                route: {
                    path: "/ticket-numbers",
                    lazy: () => import("./components").then(module => ({ Component: module.TicketNumbers }))
                }
            }
        });
    }
}