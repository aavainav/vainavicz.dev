import { createConfig, IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration } from "@shrub/core";
import { IWorkbenchService, WorkbenchService } from "./services";
import { INavTabService, ITabPanePair, NavTabService } from "./services/nav-tab";
import { IWorkbenchOptions } from "./options";

export const IWorkbenchConfiguration = createConfig<IWorkbenchConfiguration>();
export interface IWorkbenchConfiguration {
    registerTab(name: string, pair: ITabPanePair): void;
}

export class WorkbenchModule implements IModule {
    readonly name = "workbench";
    readonly dependencies = [];

    initialize(init: IModuleInitializer): void {
        init.settings.bindToOptions<IWorkbenchOptions>(IWorkbenchOptions);
        init.config(IWorkbenchConfiguration).register(({ services }: IModuleConfigurator) => ({
            registerTab: (name, pair) => services.get(INavTabService).registerTab(name, pair),
        }));
    }

    configureServices(registration: IServiceRegistration): void {
        registration.register<INavTabService, NavTabService>(INavTabService, NavTabService);
        registration.register<IWorkbenchService, WorkbenchService>(IWorkbenchService, WorkbenchService);
    }
}