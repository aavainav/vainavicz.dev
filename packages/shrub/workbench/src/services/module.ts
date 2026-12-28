import { createService, Singleton } from "@shrub/core";
import { IEvent, EventEmitter } from "@common/event-emitter";
import { IModuleStatusService, ModuleStatus } from "@common/module-loader";

import { IModulePage } from "../models/module-page";

export const IModuleService = createService<IModuleService>("workbench-module-service");

/** Defines the service holding the site's modules. */
export interface IModuleService {
    /** Raised with every module each time one arrives, loads or fails, or registers its page. */
    readonly onChanged: IEvent<ISiteModule[]>;

    /** Gets every module main.tsx lists, in its order, whether it has arrived or not. */
    getModules: () => ISiteModule[];
    /** Registers what the page of the module named shows, in place of any it had. */
    registerPage: (name: string, page: IModulePage) => void;
}

/** Defines a module on the site. */
export interface ISiteModule {
    /** Its category, as main.tsx lists it. */
    readonly category?: string;
    /** Its name, as main.tsx lists it. */
    readonly name: string;
    /** What its page shows; none until the module registers it, as it loads. */
    readonly page?: IModulePage;
    /** Where it is: loading, loaded or failed. */
    readonly status: ModuleStatus;
}

/** Holds the site's modules, read from the loader's record of the ones main.tsx lists, each with the page it registers, and raises them all as any one changes. */
@Singleton
export class ModuleService implements IModuleService {
    private readonly changed = new EventEmitter<ISiteModule[]>("modules-changed");
    /** What each module's page shows, by the module's name. */
    private pages: ReadonlyMap<string, IModulePage> = new Map();

    constructor(
        @IModuleStatusService private readonly moduleStatusService: IModuleStatusService) {
        this.moduleStatusService.onChanged(() => this.changed.emit(this.getModules()));
    }

    get onChanged(): IEvent<ISiteModule[]> { return this.changed.event; }

    getModules(): ISiteModule[] {
        const listed = this.moduleStatusService.entries.filter(entry => entry.isListed);
        return listed.map(({ category, name, status }) => ({ category, name, page: this.pages.get(name), status }));
    }

    registerPage(name: string, page: IModulePage): void {
        this.pages = new Map([...this.pages, [name, page]]);
        void this.changed.emit(this.getModules());
    }
}
