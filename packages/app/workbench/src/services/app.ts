import { createService, Singleton } from "@shrub/core";
import { IEvent, EventEmitter } from "@common/event-emitter";

import { IApp } from "../models/app";

export const IAppService = createService<IAppService>("workbench-app-service");

/** Defines the service holding the site's apps. */
export interface IAppService {
    /** Raised with every app each time one registers. */
    readonly onChanged: IEvent<IApp[]>;

    /** Gets every app registered so far, in the order they registered. */
    getApps: () => IApp[];
    /** Adds an app to the site. */
    registerApp: (app: IApp) => void;
}

/** Holds the site's apps, each registered by its own module as it loads, and raises them all as one is added. */
@Singleton
export class AppService implements IAppService {
    private apps: IApp[] = [];
    private readonly changed = new EventEmitter<IApp[]>("apps-changed");

    get onChanged(): IEvent<IApp[]> { return this.changed.event; }

    getApps(): IApp[] {
        return this.apps;
    }

    registerApp(app: IApp): void {
        this.apps = [...this.apps, app];
        void this.changed.emit(this.apps);
    }
}
