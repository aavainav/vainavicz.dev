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
            name: "queue",
            title: "Queue",
            menu: {
                icon: "bi-buildings",
                title: "Queue",
                route: {
                    path: "/queue",
                    lazy: () => import("./components/").then(m => ({ Component: m.default }))
                }
            }
        });
    }
}