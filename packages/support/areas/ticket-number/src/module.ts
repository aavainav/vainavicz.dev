import { IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration } from "@shrub/core";
import { IWorkbenchConfiguration, WorkbenchModule } from "@support/workbench";
import { ITicketNumberService, TicketNumberService } from "./services";

export class TicketNumberModule implements IModule {
    readonly name = "south-carolina";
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
            name: "ticket-number",
            menu: {
                icon: "bi-buildings",
                title: "Ticket Number",
                subtitle: "View agency ticket numbers",
                route: {
                    path: "/ticket-number",
                    lazy: () => import("./components").then(m => ({ Component: m.default }))
                }
            }
        });
    }
}