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
            name: "agencies",
            menu: {
                icon: "buildings",
                title: "Agencies",
                route: {
                    path: "/agencies",
                    lazy: () => import("./components").then(module => ({ Component: module.Agencies }))
                }
            }
        });

        const agencyLoaderComponent = () => import("./components/agency").then(module => ({ Component: module.AgencyLoader }));
        workbench.registerChildRoute("workbench", { path: "/agency/new", lazy: agencyLoaderComponent });
        workbench.registerChildRoute("workbench", { path: "/agency/:agencyOri", lazy: agencyLoaderComponent });
    }
}