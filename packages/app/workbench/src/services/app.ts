import { createService, Singleton } from "@shrub/core";
import { IObservableValue, ObservableValue } from "@common/event-emitter";

import { IApp } from "../models/app";

export const IAppService = createService<IAppService>("workbench-app-service");

/** Defines the service holding the site's apps. */
export interface IAppService {
    /** Every app registered so far, in the order they registered. */
    readonly apps: IObservableValue<ReadonlyArray<IApp>>;

    /** Adds an app to the site. */
    registerApp: (app: IApp) => void;
}

/** Holds the site's apps, each registered by its own module as it loads. */
@Singleton
export class AppService implements IAppService {
    private readonly registered = new ObservableValue<ReadonlyArray<IApp>>("apps-changed", []);

    get apps(): IObservableValue<ReadonlyArray<IApp>> { return this.registered; }

    registerApp(app: IApp): void {
        this.registered.set([...this.registered.value, app]);
    }
}
