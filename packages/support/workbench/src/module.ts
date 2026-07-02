import { EthosModule } from "@api/ethos";
import { IReactConfiguration, ReactModule } from "@common/react";
import { createConfig, IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration } from "@shrub/core";

import Workbench from "./components";
import { IWorkbenchOptions } from "./options";
import { IAlertService, AlertService } from "./services/alert";
import { ICacheService, CacheService } from "./services/cache";
import { IClientService, ClientService } from "./services/client";
import { IFormService, FormService } from "./services/form";
import { IModalService, ModalService } from "./services/modal";
import { INavTabService, ITabPanePair, NavTabService } from "./services/nav-tab";
import { ISearchService, SearchService } from "./services/search";
import { ISearchClientService, SearchClientService } from "./services/search-client";
import { IWorkbenchService, WorkbenchService } from "./services";

export const IWorkbenchConfiguration = createConfig<IWorkbenchConfiguration>();
export interface IWorkbenchConfiguration {
    registerTab(name: string, pair: ITabPanePair): void;
}

export class WorkbenchModule implements IModule {
    readonly name = "workbench";
    readonly dependencies = [
        EthosModule,
        ReactModule
    ];

    initialize(init: IModuleInitializer): void {
        init.settings.bindToOptions<IWorkbenchOptions>(IWorkbenchOptions);
        init.config(IWorkbenchConfiguration).register(({ services }: IModuleConfigurator) => ({
            registerTab: (name, pair) => services.get(INavTabService).registerTab(name, pair),
        }));
    }

    configureServices(registration: IServiceRegistration): void {
        registration.register<IAlertService, AlertService>(IAlertService, AlertService);
        registration.register<ICacheService, CacheService>(ICacheService, CacheService);
        registration.register<IClientService, ClientService>(IClientService, ClientService);
        registration.register<IFormService, FormService>(IFormService, FormService);
        registration.register<IModalService, ModalService>(IModalService, ModalService);
        registration.register<INavTabService, NavTabService>(INavTabService, NavTabService);
        registration.register<ISearchService, SearchService>(ISearchService, SearchService);
        registration.register<ISearchClientService, SearchClientService>(ISearchClientService, SearchClientService);
        registration.register<IWorkbenchService, WorkbenchService>(IWorkbenchService, WorkbenchService);
    }

    async configure({ config, next }: IModuleConfigurator): Promise<void> {
        // allow other modules the ability to configure the workbench before attempting to render
        await next();

        // render the workbench at the root of the react application.
        config.get<IReactConfiguration>(IReactConfiguration).render(Workbench);
    }   
}