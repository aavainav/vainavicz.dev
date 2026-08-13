import { IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration } from "@shrub/core";
import { IWorkbenchConfiguration, WorkbenchModule } from "@support/workbench";

import { IFormService, FormService } from "./services";

export class FormModule implements IModule {
    readonly name = "form";
    readonly dependencies = [WorkbenchModule];

    initialize({ settings }: IModuleInitializer): void {
        //settings.bindToOptions(IQueueOptions);
    }

    configureServices(registration: IServiceRegistration): void {
        registration.register<IFormService, FormService>(IFormService, FormService);
    }

    configure({ config }: IModuleConfigurator): void {
        const workbench = config.get<IWorkbenchConfiguration>(IWorkbenchConfiguration);
        workbench.registerArea({
            name: "forms",
            menu: {
                icon: "window-stack",
                title: "Forms",
                route: {
                    path: "/forms",
                    lazy: () => import("./components").then(m => ({ Component: m.default }))
                }
            }
        });
    }
}