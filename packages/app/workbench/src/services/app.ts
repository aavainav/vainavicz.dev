import { createService, Singleton } from "@shrub/core";
import { IObservableValue, ObservableValue } from "@common/event-emitter";
import { IModuleStatusService } from "@common/module-loader";

import { IApp, ISiteApp } from "../models/app";

export const IAppService = createService<IAppService>("workbench-app-service");

/** Defines the service holding the site's apps, and which of them is chosen. */
export interface IAppService {
    /** Every app registered so far, in the order they registered, each with the modules it needs. */
    readonly apps: IObservableValue<ReadonlyArray<ISiteApp>>;
    /** The id of the app chosen: the first to register, until another is; none before any has. */
    readonly chosen: IObservableValue<string | undefined>;

    /** Chooses an app by its id; one that no app has changes nothing. */
    choose: (id: string) => void;
    /** Adds an app to the site. */
    registerApp: (app: IApp) => void;
}

/** How many colours the modules are drawn in, `--ui-module-0` to `--ui-module-9`; past them, the colours repeat. */
const toneCount = 10;

/** Holds the site's apps, each registered by its own module as it loads, and reads the modules each one needs from the loader's record, which has them before the app's module configures. */
@Singleton
export class AppService implements IAppService {
    private readonly current = new ObservableValue<string | undefined>("chosen-app-changed", undefined);
    private readonly registered = new ObservableValue<ReadonlyArray<ISiteApp>>("apps-changed", []);

    constructor(
        @IModuleStatusService private readonly moduleStatusService: IModuleStatusService) {
    }

    get apps(): IObservableValue<ReadonlyArray<ISiteApp>> { return this.registered; }
    get chosen(): IObservableValue<string | undefined> { return this.current; }

    choose(id: string): void {
        if (this.registered.value.some(app => app.id === id)) {
            this.current.set(id);
        }
    }

    registerApp(app: IApp): void {
        // every app is worked out again, as a module's tone depends on which of the modules are apps
        this.registered.set(this.toSiteApps([...this.registered.value, app]));

        if (this.current.value === undefined) {
            this.current.set(app.id);
        }
    }

    /** Gives each app the modules it needs, a module's tone being its place in the loader's record, leaving out the apps. */
    private toSiteApps(apps: ReadonlyArray<IApp>): ReadonlyArray<ISiteApp> {
        const ids = new Set(apps.map(({ id }) => id));
        const names = this.moduleStatusService.entries.value.map(({ name }) => name);
        // the apps go last rather than missing, so one that another app needs has a tone too
        const ordered = [...names.filter(name => !ids.has(name)), ...names.filter(name => ids.has(name))];

        return apps.map(app => ({
            ...app,
            modules: this.moduleStatusService.getModuleDependencies(app.id).map(name => ({ name, tone: ordered.indexOf(name) % toneCount }))
        }));
    }
}
