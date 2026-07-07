import { IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration } from "@shrub/core";
import { IWorkbenchConfiguration, WorkbenchModule } from "@support/workbench";
import { IAgencyService, AgencyService } from "./services";

export class AgencyModule implements IModule {
    readonly name = "agency";
    readonly dependencies = [WorkbenchModule];

    initialize({ settings }: IModuleInitializer): void {
        //settings.bindToOptions(IAgencyOptions);
    }

    configureServices(registration: IServiceRegistration): void {
        registration.register<IAgencyService, AgencyService>(IAgencyService, AgencyService);
    }

    configure({ config }: IModuleConfigurator): void {
        const workbench = config.get<IWorkbenchConfiguration>(IWorkbenchConfiguration);
        workbench.registerArea({
            name: "agency",
            title: "Agency",
            menu: {
                icon: "bi-buildings",
                title: "Agency",
                route: {
                    path: "/agency",
                    lazy: () => import("./components/").then(m => ({ Component: m.default }))
                }
            }
        });
    }
}