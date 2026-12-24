import { createConfig, IModule, IModuleConfigurator, IModuleInitializer, IService, IServiceRegistration } from "@shrub/core";
import { IEvent } from "@common/event-emitter";

import {
    IEventService,
    IPanelService,
    IServiceCatalogService,
    IServiceGraphService,
    IServicesViewService,
    IStatusService,
    EventService,
    PanelService,
    PanelTab,
    ServiceCatalogService,
    ServiceGraphService,
    ServicesView,
    ServicesViewService,
    StatusService
} from "./services";

export const IDevtoolsConfiguration = createConfig<IDevtoolsConfiguration>();

/** Defines how other modules use the devtools. */
export interface IDevtoolsConfiguration {
    /** Logs a service's event each time it is raised (`IEventService`): `toEvent` picks the event off the service, and `describe` puts what it carried in words. Makes the service, if nothing has yet. */
    registerEvent: <TService, TValue>(service: IService<TService>, toEvent: (instance: TService) => IEvent<TValue>, describe: (value: TValue) => string) => void;
}

/** Defines the devtools: the dock along the bottom of the site, the status bar and the panel it opens, and the log every module's events go to. The workbench depends on it, so it loads first. */
export class DevtoolsModule implements IModule {
    readonly name = "devtools";

    initialize({ config }: IModuleInitializer): void {
        config(IDevtoolsConfiguration).register(({ services }: IModuleConfigurator) => ({
            registerEvent: <TService, TValue>(service: IService<TService>, toEvent: (instance: TService) => IEvent<TValue>, describe: (value: TValue) => string) =>
                services.get<IEventService>(IEventService).listen<TValue>(service.key, toEvent(services.get<TService>(service)), describe)
        }));
    }

    configureServices(registration: IServiceRegistration): void {
        registration.register<IEventService, EventService>(IEventService, EventService);
        registration.register<IPanelService, PanelService>(IPanelService, PanelService);
        registration.register<IServiceCatalogService, ServiceCatalogService>(IServiceCatalogService, ServiceCatalogService);
        registration.register<IServiceGraphService, ServiceGraphService>(IServiceGraphService, ServiceGraphService);
        registration.register<IServicesViewService, ServicesViewService>(IServicesViewService, ServicesViewService);
        registration.register<IStatusService, StatusService>(IStatusService, StatusService);
    }

    configure({ config }: IModuleConfigurator): void {
        // the devtools register their own services' events as every module does
        const devtools = config.get<IDevtoolsConfiguration>(IDevtoolsConfiguration);
        devtools.registerEvent<IPanelService, PanelTab | undefined>(IPanelService, panelService => panelService.onChanged, tab => tab ?? "closed");
        devtools.registerEvent<IServicesViewService, ServicesView>(IServicesViewService, servicesViewService => servicesViewService.onChanged, view => view);
        devtools.registerEvent<IStatusService, string[]>(IStatusService, statusService => statusService.onChanged, entries => entries.length === 0 ? "cleared" : entries.join(" · "));
    }
}
