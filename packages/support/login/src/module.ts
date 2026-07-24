import { IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration } from "@shrub/core";
import { IWorkbenchConfiguration, WorkbenchModule } from "@support/workbench";

export class LoginModule implements IModule {
    readonly name = "login";
    readonly dependencies = [WorkbenchModule];

    initialize({ settings }: IModuleInitializer): void {
        //settings.bindToOptions(IAgencyOptions);
    }

    configureServices(registration: IServiceRegistration): void {
        //registration.register<IAgencyService, AgencyService>(IAgencyService, AgencyService);
    }

    configure({ config }: IModuleConfigurator): void {
        const workbench = config.get<IWorkbenchConfiguration>(IWorkbenchConfiguration);
        workbench.registerRoute({ id: "login", path: "/login", lazy: () => import("./components").then(module => ({ Component: module.default }))});
    }
}