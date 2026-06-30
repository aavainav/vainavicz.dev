import { createConfig, IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration } from "@shrub/core";
import { IWorkbenchService, WorkbenchService } from "./services";
import { INavTabService, NavTabService, ITab } from "./services/nav-tab";
import { IWorkbenchOptions } from "./options";

export const IWorkbenchConfiguration = createConfig<IWorkbenchConfiguration>();
export interface IWorkbenchConfiguration {
    registerTab(tab: ITab): void;
}

export class WorkbenchModule implements IModule {
    readonly name = "workbench";
    readonly dependencies = [];

    initialize(init: IModuleInitializer): void {
        init.settings.bindToOptions<IWorkbenchOptions>(IWorkbenchOptions);
        init.config(IWorkbenchConfiguration).register(({ services }: IModuleConfigurator) => ({
            registerTab: tab => services.get(INavTabService).registerTab(tab),
        }));
    }

    configureServices(registration: IServiceRegistration): void {
        registration.register<INavTabService, NavTabService>(INavTabService, NavTabService);
        registration.register<IWorkbenchService, WorkbenchService>(IWorkbenchService, WorkbenchService);
    }
}