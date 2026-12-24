import { IModuleConfigurationType, IModuleConfigurator, IModuleInitializer, IOptions, IServiceCollection, ModuleInstanceOrConstructor, ServiceMap } from "@shrub/core";

import { ISortedModule, ModuleSorter } from "./module-sorter";
import { IModuleStatusService, ModuleStatusService, ModuleStep } from "./module-status";

/** Defines what main.tsx lists for an area or a project: its module's name, and the lazy import of it, so it loads as a chunk of its own. */
export interface IModuleBootstrapper {
    /** The name of the module it imports, as the module names itself (`workspace`), so it can be shown loading, or failed, before it arrives. */
    readonly name: string;

    /** Imports the module. */
    load: () => Promise<ModuleInstanceOrConstructor>;
}

/** Defines what the loader loads. */
export interface IModuleLoaderOptions {
    /** The bootstrappers whose chunks download as the site starts, side by side. */
    readonly bootstrappers: ReadonlyArray<IModuleBootstrapper>;
    /** The modules in the main bundle, there at once. */
    readonly modules: ReadonlyArray<ModuleInstanceOrConstructor>;
}

/** A configuration's callback, as a module registers it. */
type ConfigurationCallback = (configurator: IModuleConfigurator) => unknown;

/** Loads the site's modules as shrub's `ModuleLoader` does, with two differences: every bootstrapper's chunk downloads at once, where shrub's walk awaits each in turn, and each module is kept apart. The modules are put in order (`ModuleSorter`): the main bundle's, then each bootstrapper's in the order main.tsx lists them, whatever order they land in. Then, as shrub does, every module's `initialize`, every `configureServices` into one `ServiceMap`, which is then frozen, and `configure` as one chain with `next`. A module that fails at any step is marked failed and written to the console, and every module that needs it fails with it; the rest load. Each step is recorded in `IModuleStatusService`, registered before any module, so every module can read it; `statuses` is the same service, there from the moment the loader is made, so a load can be followed as it goes. A loader loads once. */
export class ModuleLoader {
    /** When each bootstrapper's import resolved, by its name. */
    private arrivals: ReadonlyMap<string, number> = new Map();
    /** The configurations the modules register, by key. */
    private configurations: ReadonlyMap<symbol, ConfigurationCallback> = new Map();
    /** The names of the modules that failed. */
    private failed: ReadonlySet<string> = new Set();
    /** What every module's initialize is handed: the loader keeps the configurations it registers; there are no settings to bind, as the site has none. */
    private readonly initializer: IModuleInitializer = {
        config: <T>(type: IModuleConfigurationType<T>) => ({
            register: (callback: (configurator: IModuleConfigurator) => T): void => {
                this.configurations = new Map([...this.configurations, [type.key, callback]]);
            }
        }),
        settings: {
            bindToOptions: (): void => {
                throw new Error("The site's modules have no settings to bind.");
            }
        }
    };
    /** The services every module registers and uses. */
    private readonly services = new ServiceMap();
    /** Puts the modules in order. */
    private readonly sorter = new ModuleSorter();
    /** Where each module's steps are recorded. */
    private readonly statusService = new ModuleStatusService();

    get statuses(): IModuleStatusService { return this.statusService; }

    /** Loads the main bundle's modules and every bootstrapper's, and answers the services once each module has loaded or failed. */
    async load({ bootstrappers, modules }: IModuleLoaderOptions): Promise<IServiceCollection> {
        this.services.registerInstance<IModuleStatusService, ModuleStatusService>(IModuleStatusService, this.statusService);

        // the main bundle's modules first, so they come first in the order, and in the statuses
        modules.forEach(module => this.sort(module));

        // every chunk at once, so they download side by side, where shrub's walk would await each in turn
        const downloads = Promise.all(bootstrappers.map(async bootstrapper => ({ bootstrapper, module: await this.download(bootstrapper) })));

        // in the order main.tsx lists them, whatever order they land in, so the site loads the same way each time
        for (const { bootstrapper, module } of await downloads) {
            if (module !== undefined) {
                this.sort(module, bootstrapper.name);
            }
        }

        const sorted = this.sorter.modules;
        for (const entry of sorted) {
            await this.run(entry, "initialize", () => entry.module.initialize?.(this.initializer));
        }

        for (const entry of sorted) {
            await this.run(entry, "configureServices", () => entry.module.configureServices?.(this.services));
        }

        this.services.freeze();

        // one chain, as shrub's: a module's next configures every module after it, and the chain goes on past one that never calls it
        const iterator = sorted[Symbol.iterator]();
        const next = async (): Promise<void> => {
            for (const entry of iterator) {
                await this.run(entry, "configure", async () => {
                    await entry.module.configure?.(configurator);
                    this.statusService.setLoaded(entry.module.name);
                });
            }
        };
        const configurator = this.toConfigurator(next);
        await next();

        return this.services;
    }

    /** Imports a bootstrapper's module, marked loading until it lands; one whose import fails fails. */
    private async download(bootstrapper: IModuleBootstrapper): Promise<ModuleInstanceOrConstructor | undefined> {
        this.statusService.setLoading(bootstrapper.name);
        try {
            const module = await bootstrapper.load();
            this.arrivals = new Map([...this.arrivals, [bootstrapper.name, performance.now()]]);
            return module;
        } catch (error) {
            this.fail(bootstrapper.name, "import", error);
            return undefined;
        }
    }

    /** Marks a module failed, writing what was thrown to the console. */
    private fail(name: string, step: ModuleStep, error: unknown): void {
        this.failed = new Set([...this.failed, name]);
        console.error(`${name} failed in ${step}.`, error);
        this.statusService.setFailed(name, step, error);
    }

    /** Runs one of a module's steps, unless it has failed already; fails it instead if a module it needs has failed, or if the step throws. */
    private async run({ module, needs }: ISortedModule, step: ModuleStep, action: () => unknown): Promise<void> {
        if (this.failed.has(module.name)) {
            return;
        }

        const failedNeed = needs.find(need => this.failed.has(need));
        if (failedNeed !== undefined) {
            this.fail(module.name, step, new Error(`It needs ${failedNeed}, which failed.`));
            return;
        }

        try {
            await action();
        } catch (error) {
            this.fail(module.name, step, error);
        }
    }

    /** Puts a module in order, after any it needs not put yet, recording each module put as arrived. A bootstrapper's module (`name`) that can't be put fails; one of the main bundle's throws, as the site can't start without it. */
    private sort(dependency: unknown, name?: string): void {
        const before = this.sorter.modules.length;
        try {
            this.sorter.add(dependency, name);
        } catch (error) {
            if (name === undefined) {
                throw error;
            }

            this.fail(name, "import", error);
        } finally {
            // a module put ahead of one refused is in the order all the same, and loads
            for (const { module, needs } of this.sorter.modules.slice(before)) {
                this.statusService.setArrived(module.name, needs, this.arrivals.get(module.name));
            }
        }
    }

    /** What every module's configure is handed: the services, the configurations the modules registered, each answered with this configurator, and next. There are no settings, as the site has none. */
    private toConfigurator(next: () => Promise<void>): IModuleConfigurator {
        const configurator: IModuleConfigurator = {
            config: {
                get: <T>(type: IModuleConfigurationType<T>): T => {
                    const callback = this.configurations.get(type.key);
                    if (callback === undefined) {
                        throw new Error(`Config ${type.key.toString()} not found`);
                    }

                    return callback(configurator) as T;
                }
            },
            next,
            options: { get: <T>(options: IOptions<T>): T => this.services.getOptions<T>(options) },
            services: this.services,
            settings: {}
        };

        return configurator;
    }
}
