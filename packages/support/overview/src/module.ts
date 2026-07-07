import { IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration } from "@shrub/core";
import { IWorkbenchConfiguration, WorkbenchModule } from "@support/workbench";
import { IOverviewService, OverviewService } from "./services";

export class OverviewModule implements IModule {
    readonly name = "overview";
    readonly dependencies = [WorkbenchModule];

    initialize({ settings }: IModuleInitializer): void {
        //settings.bindToOptions(IOverviewOptions);
    }

    configureServices(registration: IServiceRegistration): void {
        registration.register<IOverviewService, OverviewService>(IOverviewService, OverviewService);
    }

    configure({ config }: IModuleConfigurator): void {
        const workbench = config.get<IWorkbenchConfiguration>(IWorkbenchConfiguration);
        workbench.registerArea({
            name: "overview",
            title: "Overview",
            menu: {
                icon: "bi-house",
                title: "Overview",
                order: 1,
                route: {
                    index: true,
                    lazy: () => import("./components/").then(m => ({ Component: m.default }))
                }
            }
        });
    }
}