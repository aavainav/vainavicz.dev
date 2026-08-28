import { IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration } from "@shrub/core";
import { IWorkbenchConfiguration, WorkbenchModule } from "@support/workbench";

import { IFormService, FormService } from "./services";
import { IFormConfigurationService, FormConfigurationService } from "./services/configuration";
import { ITreeviewService, TreeviewService } from "./services/treeview";

export class FormConfigurationModule implements IModule {
    readonly name = "form-configuration";
    readonly dependencies = [WorkbenchModule];

    initialize({ settings }: IModuleInitializer): void {
        //settings.bindToOptions(IQueueOptions);
    }

    configureServices(registration: IServiceRegistration): void {
        registration.register<IFormService, FormService>(IFormService, FormService);
        registration.register<IFormConfigurationService, FormConfigurationService>(IFormConfigurationService, FormConfigurationService);
        registration.register<ITreeviewService, TreeviewService>(ITreeviewService, TreeviewService);
    }

    configure({ config }: IModuleConfigurator): void {
        const workbench = config.get<IWorkbenchConfiguration>(IWorkbenchConfiguration);
        workbench.registerArea({
            name: "form-configurations",
            menu: {
                icon: "window-stack",
                title: "Form Configurations",
                route: {
                    path: "/forms",
                    lazy: () => import("./components").then(module => ({ Component: module.FormConfigurations }))
                }
            }
        });

        workbench.registerChildRoute(
            "workbench", 
            { 
                path: "/form/configuration/:formConfigurationId", 
                lazy: () => import("./components/configuration").then(module => ({ Component: module.FormConfigurationLoader }))
            }
        );
    }
}