import { IModule, IModuleInitializer, IServiceRegistration } from "@shrub/core";
import { WorkbenchModule } from "@support/workbench";
import { IQueueService, QueueService } from "./services";

export class QueueModule implements IModule {
    readonly name = "queue";
    readonly dependencies = [WorkbenchModule];

    initialize({ settings }: IModuleInitializer): void {
        //settings.bindToOptions(IQueueOptions);
    }

    configureServices(registration: IServiceRegistration): void {
        registration.register<IQueueService, QueueService>(IQueueService, QueueService);
    }
}