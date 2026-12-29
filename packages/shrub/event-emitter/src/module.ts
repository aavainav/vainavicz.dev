import { IModule, IModuleConfigurator, IServiceRegistration } from "@shrub/core";
import { IWorkbenchConfiguration, WorkbenchModule } from "@shrub-app/workbench";

import { EventDemo } from "./components/event-demo";
import { sample } from "./sample";
import { IListeningService, ListeningService } from "./services/listening";

/** Defines the event emitter's module: its page on the site, and the service behind the page's demo. The package it is about, @common/event-emitter, is no module itself, and needs none. */
export class EventEmitterModule implements IModule {
    readonly name = "event-emitter";
    readonly dependencies = [WorkbenchModule];

    configureServices(registration: IServiceRegistration): void {
        registration.register<IListeningService, ListeningService>(IListeningService, ListeningService);
    }

    configure({ config }: IModuleConfigurator): void {
        config.get<IWorkbenchConfiguration>(IWorkbenchConfiguration).registerPage(this.name, {
            demo: EventDemo,
            description: "Typed events. One part of an app says that something happened, and any other part can listen, without either knowing about the other.",
            sample
        });
    }
}
