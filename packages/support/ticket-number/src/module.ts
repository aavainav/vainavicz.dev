import { IModule, IModuleInitializer, IServiceRegistration } from "@shrub/core";
import { WorkbenchModule } from "@support/workbench";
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
}