import { IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration } from "@shrub/core";
import { IWorkbenchConfiguration, WorkbenchModule } from "@support/workbench";
import { IFormIOService, FormIOService } from "./services";

export class FormIOModule implements IModule {
    readonly name = "form-io";
    readonly dependencies = [WorkbenchModule];

    initialize({ settings }: IModuleInitializer): void {
        //settings.bindToOptions(IFormIOOptions);
    }

    configureServices(registration: IServiceRegistration): void {
        registration.register<IFormIOService, FormIOService>(IFormIOService, FormIOService);
    }

    configure({ config }: IModuleConfigurator): void {
        const workbench = config.get<IWorkbenchConfiguration>(IWorkbenchConfiguration);
        workbench.registerArea({
            name: "form-io",
            menu: {
                icon: "wrench-adjustable-circle",
                title: "Form IO",
                route: {
                    path: "/form-io",
                    lazy: () => import("./components").then(m => ({ Component: m.default }))
                }
            }
        });
    }
}