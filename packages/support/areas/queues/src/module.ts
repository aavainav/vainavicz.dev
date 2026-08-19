import { IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration } from "@shrub/core";
import { IWorkbenchConfiguration, WorkbenchModule } from "@support/workbench";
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

    configure({ config }: IModuleConfigurator): void {
        const workbench = config.get<IWorkbenchConfiguration>(IWorkbenchConfiguration);
        workbench.registerArea({
            name: "queues",
            menu: {
                icon: "stack",
                title: "Queues",
                route: {
                    path: "/queues",
                    lazy: () => import("./components").then(module => ({ Component: module.default }))
                }
            }
        });
    }
}