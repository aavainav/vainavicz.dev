import { IModule, IModuleConfigurationType, IModuleConfigurator, IModuleInitializer, IOptions, IServiceCollection, IServiceRegistration, ModuleInstanceOrConstructor, ServiceMap } from "@shrub/core";

import { ISortedModule, ModuleSorter } from "./module-sorter";
import { IModuleStatusService, ModuleLifecycleMethod, ModuleStatusService, ModuleStep } from "./module-status";
import { createServiceRegistration } from "./service-registration";

/** Defines what main.tsx lists for an area or a project: its module's name, and the lazy import of it, so it loads as a chunk of its own. */
export interface IModuleBootstrapper {
    /** What kind of module it is, for a site that groups its modules, so it can be grouped before it arrives. */
    readonly category?: string;
    /** The name of the module it imports, as the module names itself (`workspace`), so it can be shown loading, or failed, before it arrives. */
    readonly name: string;

    /** Imports the module. */
    load: () => Promise<ModuleInstanceOrConstructor>;
}

/** Defines what the loader loads. */
export interface IModuleLoaderOptions {
    /** The bootstrappers whose chunks download as the site starts, side by side, each module loading as its chunk lands. */
    readonly bootstrappers: ReadonlyArray<IModuleBootstrapper>;
    /** The modules in the main bundle, there at once, which load first and draw the site. */
    readonly modules: ReadonlyArray<ModuleInstanceOrConstructor>;
}

/** A configuration's callback, as a module registers it. */
type ConfigurationCallback = (configurator: IModuleConfigurator) => unknown;

/** The lifecycle methods the loader calls, in the order it calls them. */
const lifecycleMethods: ReadonlyArray<ModuleLifecycleMethod> = ["initialize", "configureServices", "configure"];

/** Which of those a module defines, in the same order. */
function toLifecycleMethods(module: IModule): ReadonlyArray<ModuleLifecycleMethod> {
    return lifecycleMethods.filter(method => module[method] !== undefined);
}

/** Loads the site's modules with shrub's hooks, progressively: the main bundle's first, waiting for no chunk, so the site draws as soon as they have configured; then each bootstrapper's module as its chunk lands, whatever order they land in, so one that is slow holds up only the modules that need it. Every chunk downloads at once, where shrub's walk awaits each in turn. Each group of modules put in order (`ModuleSorter`) runs shrub's hooks as shrub's load does: every `initialize`, every `configureServices` into the one `ServiceMap`, then `configure` as one chain with `next`. The services stay open for every group's registrations, and are frozen once every module has loaded or failed. A module that fails at any step is marked failed and written to the console, and every module that needs it fails with it; the rest load. Each step is recorded in `IModuleStatusService`, registered before any module, so every module can read it; `statuses` is the same service, there from the moment the loader is made, so a load can be followed as it goes. A loader loads once. */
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
    /** The load of each module a chunk brought, by its name, which a module that needs it waits for. */
    private loads: ReadonlyMap<string, Promise<void>> = new Map();
    /** The services every module registers and uses. */
    private readonly services = new ServiceMap();
    /** Puts the modules in order. */
    private readonly sorter = new ModuleSorter();
    /** Where each module's steps are recorded. */
    private readonly statusService = new ModuleStatusService();

    get statuses(): IModuleStatusService { return this.statusService; }

    /** Loads the main bundle's modules, then each bootstrapper's as its chunk lands, and answers the services once every module has loaded or failed; the site draws once the main bundle has configured, well before that. */
    async load({ bootstrappers, modules }: IModuleLoaderOptions): Promise<IServiceCollection> {
        this.services.registerInstance<IModuleStatusService, ModuleStatusService>(IModuleStatusService, this.statusService);

        // the main bundle's modules first, so they come first in the order, and in the statuses
        const main = modules.flatMap(module => this.sort(module));

        // every chunk at once, so they download side by side, where shrub's walk would await each in turn
        const downloads = bootstrappers.map(async bootstrapper => ({ bootstrapper, module: await this.download(bootstrapper) }));

        // the main bundle waits for no chunk, so the site draws as soon as it has configured
        await this.loadModules(main);

        // then each chunk's modules as it lands, whatever order main.tsx lists them in
        await Promise.all(downloads.map(async download => {
            const { bootstrapper, module } = await download;
            if (module !== undefined) {
                await this.loadChunk(this.sort(module, bootstrapper.name));
            }
        }));

        // every module has loaded or failed, so nothing registers from here on
        this.services.freeze();
        return this.services;
    }

    /** Imports a bootstrapper's module, marked loading until it lands; one whose import fails fails. */
    private async download(bootstrapper: IModuleBootstrapper): Promise<ModuleInstanceOrConstructor | undefined> {
        this.statusService.setLoading(bootstrapper.name, bootstrapper.category);
        try {
            const module = await bootstrapper.load();
            this.arrivals = new Map([...this.arrivals, [bootstrapper.name, performance.now()]]);
            return module;
        } catch (error) {
            // one that another's chunk brought first has loaded all the same
            if (!this.loads.has(bootstrapper.name)) {
                this.fail(bootstrapper.name, "import", error);
            }

            return undefined;
        }
    }

    /** Marks a module failed, writing what was thrown to the console. */
    private fail(name: string, step: ModuleStep, error: unknown): void {
        this.failed = new Set([...this.failed, name]);
        console.error(`${name} failed in ${step}.`, error);
        this.statusService.setFailed(name, step, error);
    }

    /** Loads the modules a chunk brought, once those they need from the chunks before it have loaded or failed; the main bundle's have by then. */
    private async loadChunk(modules: ReadonlyArray<ISortedModule>): Promise<void> {
        const needed = modules.flatMap(({ dependencies }) => dependencies.map(dependency => this.loads.get(dependency)));
        const load = Promise.all(needed).then(() => this.loadModules(modules));
        this.loads = new Map([...this.loads, ...modules.map(({ module }) => [module.name, load] as const)]);
        await load;
    }

    /** Runs shrub's hooks over modules just put in order, as shrub's load does: every initialize, every configureServices, then configure as one chain with next, a module's next configuring every one after it, and the chain going on past one that never calls it. */
    private async loadModules(modules: ReadonlyArray<ISortedModule>): Promise<void> {
        for (const entry of modules) {
            await this.run(entry, "initialize", () => entry.module.initialize?.(this.initializer));
        }

        for (const entry of modules) {
            await this.run(entry, "configureServices", () => entry.module.configureServices?.(this.toRegistration(entry.module.name)));
        }

        const iterator = modules[Symbol.iterator]();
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
    }

    /** Runs one of a module's steps, unless it has failed already; fails it instead if a module it needs has failed, or if the step throws. */
    private async run({ dependencies, module }: ISortedModule, step: ModuleStep, action: () => unknown): Promise<void> {
        if (this.failed.has(module.name)) {
            return;
        }

        const failedDependency = dependencies.find(dependency => this.failed.has(dependency));
        if (failedDependency !== undefined) {
            this.fail(module.name, step, new Error(`It needs ${failedDependency}, which failed.`));
            return;
        }

        try {
            await action();
        } catch (error) {
            this.fail(module.name, step, error);
        }
    }

    /** Puts a module in order, after any it needs not put yet, recording each module put as arrived, and its own if another's chunk put it first, and answers the modules it put. A bootstrapper's module (`name`) that can't be put fails; one of the main bundle's throws, as the site can't start without it. */
    private sort(dependency: unknown, name?: string): ReadonlyArray<ISortedModule> {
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
            for (const { dependencies, module } of this.sorter.modules.filter((entry, index) => index >= before || entry.module.name === name)) {
                this.statusService.setArrived(module.name, dependencies, this.arrivals.get(module.name), toLifecycleMethods(module));
            }
        }

        return this.sorter.modules.slice(before);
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

    /** What a module's configureServices is handed: a registration of its own, recording each service it registers as it does. */
    private toRegistration(name: string): IServiceRegistration {
        return createServiceRegistration(this.services, key => this.statusService.setRegistered(name, key));
    }
}
