import { createConfig, createOptions, createService, IModule, IModuleConfigurator, IServiceCollection, IServiceRegistration, ModuleConstructor, ModuleInstanceOrConstructor, ModuleLoader as ShrubModuleLoader, ServiceMap } from "@shrub/core";
import { describe, expect, it, vi } from "vitest";

import { IModuleBootstrapper, IModuleEntry, IModuleStatusService, ModuleLifecycleMethod, ModuleLoader } from "../src";

/** Defines a small site of modules, each writing the hooks it runs to the same list: a core, a shell that needs it and configures the modules after it inside its next, an area that needs the shell, and a project that needs the area. */
interface ISite {
    /** The area's class. */
    readonly area: ModuleConstructor;
    /** The project's class. */
    readonly project: ModuleConstructor;
    /** The shell's class: the main bundle. */
    readonly shell: ModuleConstructor;
}

/** The lifecycle methods each module createModule makes defines: all the loader calls, in order. */
const everyMethod: ReadonlyArray<ModuleLifecycleMethod> = ["initialize", "configureServices", "configure"];

/** Makes a module class named `name` that needs `dependencies`, writing each hook it runs to `calls`; `configure`, if given, runs inside its own configure. */
function createModule(calls: string[], name: string, dependencies: ModuleConstructor[] = [], configure?: (configurator: IModuleConfigurator) => Promise<void>): ModuleConstructor {
    return class implements IModule {
        readonly name = name;
        readonly dependencies = dependencies;

        initialize(): void {
            calls.push(`${name} initialize`);
        }

        configureServices(): void {
            calls.push(`${name} configureServices`);
        }

        async configure(configurator: IModuleConfigurator): Promise<void> {
            calls.push(`${name} configure`);
            await configure?.(configurator);
        }
    };
}

/** Makes the small site, its modules writing their hooks to `calls`. */
function createSite(calls: string[]): ISite {
    const core = createModule(calls, "core");
    const shell = createModule(calls, "shell", [core], async ({ next }) => {
        await next();
        calls.push("shell configured after next");
    });
    const area = createModule(calls, "area", [shell]);
    return { area, project: createModule(calls, "project", [area]), shell };
}

/** A bootstrapper whose import answers the module given at once. */
function toBootstrapper(name: string, module: ModuleInstanceOrConstructor): IModuleBootstrapper {
    return { name, load: async () => module };
}

/** The statuses the load recorded, without which are listed, their lifecycle methods, their times or the stacks of their errors, which differ from run to run. */
function readStatuses(services: IServiceCollection): Omit<IModuleEntry, "arrivedAt" | "isListed" | "lifecycleMethods">[] {
    return services.get<IModuleStatusService>(IModuleStatusService).entries.value.map(({ arrivedAt, error, isListed, lifecycleMethods, ...entry }) => error ? { ...entry, error: { message: error.message, step: error.step } } : entry);
}

/** The services the load recorded for each module, by its name. */
function readServices(services: IServiceCollection): Record<string, ReadonlyArray<string> | undefined> {
    return Object.fromEntries(services.get<IModuleStatusService>(IModuleStatusService).entries.value.map(entry => [entry.name, entry.services]));
}

describe("ModuleLoader", () => {
    it("runs the main bundle's hooks in the order shrub's ModuleLoader does, a module's next configuring the modules after it", async () => {
        const shrubCalls: string[] = [];
        const shrubSite = createSite(shrubCalls);
        await ShrubModuleLoader.load([{ name: "host", dependencies: [shrubSite.shell, async () => shrubSite.project, async () => shrubSite.area] }]);

        const calls: string[] = [];
        const site = createSite(calls);
        await new ModuleLoader().load({ bootstrappers: [], modules: [site.shell, site.project, site.area] });

        expect(calls).toEqual(shrubCalls);
        expect(calls).toEqual([
            "core initialize", "shell initialize", "area initialize", "project initialize",
            "core configureServices", "shell configureServices", "area configureServices", "project configureServices",
            "core configure", "shell configure", "area configure", "project configure", "shell configured after next"
        ]);
    });

    it("loads the main bundle without waiting for any chunk, then a bootstrapper's module, every hook, once it lands", async () => {
        const calls: string[] = [];
        const site = createSite(calls);
        const landing = Promise.withResolvers<ModuleInstanceOrConstructor>();

        const loading = new ModuleLoader().load({ bootstrappers: [{ name: "area", load: () => landing.promise }], modules: [site.shell] });
        await vi.waitFor(() => expect(calls).toContain("shell configured after next"));
        expect(calls).toEqual(["core initialize", "shell initialize", "core configureServices", "shell configureServices", "core configure", "shell configure", "shell configured after next"]);

        landing.resolve(site.area);
        await loading;
        expect(calls.slice(7)).toEqual(["area initialize", "area configureServices", "area configure"]);
    });

    it("asks for every bootstrapper's import at once, and loads each module as it lands, waiting for none listed before it", async () => {
        const calls: string[] = [];
        const site = createSite(calls);
        const other = createModule(calls, "other", [site.shell]);
        const areaLanding = Promise.withResolvers<ModuleInstanceOrConstructor>();
        const otherLanding = Promise.withResolvers<ModuleInstanceOrConstructor>();
        const asked: string[] = [];

        const loading = new ModuleLoader().load({
            bootstrappers: [
                { name: "area", load: () => { asked.push("area"); return areaLanding.promise; } },
                { name: "other", load: () => { asked.push("other"); return otherLanding.promise; } }
            ],
            modules: [site.shell]
        });
        expect(asked).toEqual(["area", "other"]);

        otherLanding.resolve(other);
        await vi.waitFor(() => expect(calls).toContain("other configure"));
        expect(calls).not.toContain("area initialize");

        areaLanding.resolve(site.area);
        await loading;
        expect(calls.filter(call => call.endsWith(" configure"))).toEqual(["core configure", "shell configure", "other configure", "area configure"]);
    });

    it("holds up only the modules that need one still configuring, loading the rest", async () => {
        const calls: string[] = [];
        const configuring = Promise.withResolvers<void>();
        const site = createSite(calls);
        const area = createModule(calls, "area", [site.shell], async () => {
            await configuring.promise;
            calls.push("area configured");
        });
        const project = createModule(calls, "project", [area]);
        const other = createModule(calls, "other", [site.shell]);

        const loading = new ModuleLoader().load({ bootstrappers: [toBootstrapper("area", area), toBootstrapper("project", project), toBootstrapper("other", other)], modules: [site.shell] });
        await vi.waitFor(() => expect(calls).toContain("other configure"));
        expect(calls).not.toContain("project initialize");

        configuring.resolve();
        await loading;
        expect(calls.slice(-4)).toEqual(["area configured", "project initialize", "project configureServices", "project configure"]);
    });

    it("answers a configuration one module registers to the modules after it, with the services", async () => {
        const IServicesConfiguration = createConfig<IServiceCollection>();
        const answered: IServiceCollection[] = [];
        const registering: IModule = { name: "registering", initialize: ({ config }) => config(IServicesConfiguration).register(({ services }) => services) };
        const asking: IModule = { name: "asking", dependencies: [registering], configure: ({ config }) => { answered.push(config.get<IServiceCollection>(IServicesConfiguration)); } };

        const services = await new ModuleLoader().load({ bootstrappers: [toBootstrapper("asking", asking)], modules: [registering] });

        expect(answered).toEqual([services]);
    });

    it("takes the services a bootstrapper's module registers after the main bundle has configured, and freezes the services once every module has loaded", async () => {
        const ILateService = createService<object>("late-service");
        const late: IModule = { name: "late", configureServices: registration => registration.registerInstance<object, object>(ILateService, { late: true }) };

        const services = await new ModuleLoader().load({ bootstrappers: [toBootstrapper("late", late)], modules: [createSite([]).shell] });

        expect(services.get<object>(ILateService)).toEqual({ late: true });
        // registerInstance doesn't check, so a factory's registration shows it
        expect(() => (services as ServiceMap).registerSingleton<object, object>(ILateService, { create: () => ({}) })).toThrow("Service collection is frozen");
    });

    it("records each module: loading until it lands, then what it needs and when it arrived, then loaded; the main bundle's with no time", async () => {
        const site = createSite([]);
        const landing = Promise.withResolvers<ModuleInstanceOrConstructor>();
        const loader = new ModuleLoader();

        const loading = loader.load({ bootstrappers: [{ name: "area", load: () => landing.promise }], modules: [site.shell] });
        expect(loader.statuses.entries.value).toEqual([{ dependencies: [], lifecycleMethods: everyMethod, name: "core", status: "loading" }, { dependencies: ["core"], lifecycleMethods: everyMethod, name: "shell", status: "loading" }, { isListed: true, name: "area", status: "loading" }]);

        landing.resolve(site.area);
        const services = await loading;
        expect(readStatuses(services)).toEqual([{ dependencies: [], name: "core", status: "loaded" }, { dependencies: ["core"], name: "shell", status: "loaded" }, { dependencies: ["shell"], name: "area", status: "loaded" }]);
        expect(loader.statuses.entries.value.map(entry => typeof entry.arrivedAt)).toEqual(["undefined", "undefined", "number"]);
    });

    it("records the category a bootstrapper gives its module, before the module arrives", async () => {
        const loader = new ModuleLoader();
        void loader.load({ bootstrappers: [{ category: "events", name: "area", load: () => new Promise(() => undefined) }], modules: [] });

        expect(loader.statuses.entries.value).toEqual([{ category: "events", isListed: true, name: "area", status: "loading" }]);
    });

    it("records which lifecycle methods each module defines, in the order they run, and nothing for one whose import fails", async () => {
        vi.spyOn(console, "error").mockImplementation(() => undefined);
        const some: IModule = { name: "some", configure: () => undefined, configureServices: undefined, initialize: () => undefined };
        const none: IModule = { name: "none" };
        const loader = new ModuleLoader();

        await loader.load({
            bootstrappers: [toBootstrapper("some", some), toBootstrapper("none", none), { name: "area", load: () => Promise.reject(new Error("offline")) }],
            modules: [createModule([], "all")]
        });

        expect(loader.statuses.entries.value.map(({ lifecycleMethods, name }) => ({ lifecycleMethods, name }))).toEqual([
            { lifecycleMethods: everyMethod, name: "all" },
            { lifecycleMethods: ["initialize", "configure"], name: "some" },
            { lifecycleMethods: [], name: "none" },
            { lifecycleMethods: undefined, name: "area" }
        ]);
    });

    it("fails a module whose import fails, and every module that needs it, writing each to the console, and loads the rest", async () => {
        const errors = vi.spyOn(console, "error").mockImplementation(() => undefined);
        const calls: string[] = [];
        const site = createSite(calls);
        const other = createModule(calls, "other", [site.shell]);
        const offline = new Error("offline");

        const services = await new ModuleLoader().load({
            bootstrappers: [{ name: "area", load: () => Promise.reject(offline) }, toBootstrapper("project", site.project), toBootstrapper("other", other)],
            modules: [site.shell]
        });

        expect(readStatuses(services)).toEqual([
            { dependencies: [], name: "core", status: "loaded" },
            { dependencies: ["core"], name: "shell", status: "loaded" },
            { dependencies: ["shell"], error: { message: "offline", step: "import" }, name: "area", status: "failed" },
            { dependencies: ["area"], error: { message: "It needs area, which failed.", step: "initialize" }, name: "project", status: "failed" },
            { dependencies: ["shell"], name: "other", status: "loaded" }
        ]);
        expect(calls.filter(call => call.startsWith("area") || call.startsWith("project"))).toEqual([]);
        expect(calls).toContain("other configure");
        expect(errors.mock.calls.map(([message]) => message)).toEqual(["area failed in import.", "project failed in initialize."]);
        expect(errors.mock.calls[0][1]).toBe(offline);
    });

    it("keeps a module that another's chunk brought, when its own import fails after", async () => {
        const errors = vi.spyOn(console, "error").mockImplementation(() => undefined);
        const site = createSite([]);
        const landing = Promise.withResolvers<ModuleInstanceOrConstructor>();
        const loader = new ModuleLoader();

        const loading = loader.load({ bootstrappers: [{ name: "area", load: () => landing.promise }, toBootstrapper("project", site.project)], modules: [site.shell] });
        await vi.waitFor(() => expect(loader.statuses.entries.value.find(entry => entry.name === "project")?.status).toBe("loaded"));
        landing.reject(new Error("offline"));

        expect(readStatuses(await loading).slice(2)).toEqual([{ dependencies: ["shell"], name: "area", status: "loaded" }, { dependencies: ["area"], name: "project", status: "loaded" }]);
        expect(errors).not.toHaveBeenCalled();
    });

    it("records the services each module registers as it does, side by side, and none for one that registers none", async () => {
        const first = Promise.withResolvers<void>();
        const second = Promise.withResolvers<void>();
        // each registers one, waits, and registers another, so the two overlap
        const area: IModule = {
            name: "area",
            configureServices: async registration => {
                registration.registerInstance<object, object>(createService<object>("area-first-service"), {});
                first.resolve();
                await second.promise;
                registration.registerInstance<object, object>(createService<object>("area-second-service"), {});
            }
        };
        const project: IModule = {
            name: "project",
            configureServices: async registration => {
                await first.promise;
                registration.registerInstance<object, object>(createService<object>("project-service"), {});
                second.resolve();
            }
        };

        const services = await new ModuleLoader().load({ bootstrappers: [toBootstrapper("area", area), toBootstrapper("project", project)], modules: [createSite([]).shell] });

        expect(readServices(services)).toEqual({ area: ["area-first-service", "area-second-service"], core: undefined, project: ["project-service"], shell: undefined });
    });

    it("leaves a service with the module that replaced it, though the first is still registering", async () => {
        const IShared = createService<object>("shared-service");
        const registered = Promise.withResolvers<void>();
        const replaced = Promise.withResolvers<void>();
        const area: IModule = {
            name: "area",
            configureServices: async registration => {
                registration.registerInstance<object, object>(IShared, { of: "area" });
                registered.resolve();
                await replaced.promise;
            }
        };
        const project: IModule = {
            name: "project",
            configureServices: async registration => {
                await registered.promise;
                registration.registerInstance<object, object>(IShared, { of: "project" });
                replaced.resolve();
            }
        };

        const services = await new ModuleLoader().load({ bootstrappers: [toBootstrapper("area", area), toBootstrapper("project", project)], modules: [] });

        expect(services.get<object>(IShared)).toEqual({ of: "project" });
        expect(readServices(services)).toEqual({ area: undefined, project: ["shared-service"] });
    });

    it("records a service a module registers later, from its configure", async () => {
        const registrations: IServiceRegistration[] = [];
        const late: IModule = {
            name: "late",
            configure: () => registrations.forEach(registration => registration.registerInstance<object, object>(createService<object>("late-service"), {})),
            configureServices: registration => {
                registrations.push(registration);
            }
        };

        const services = await new ModuleLoader().load({ bootstrappers: [], modules: [late] });

        expect(readServices(services)).toEqual({ late: ["late-service"] });
    });

    it("keeps the services a module registered before it threw, and still fails it", async () => {
        vi.spyOn(console, "error").mockImplementation(() => undefined);
        const area: IModule = {
            name: "area",
            configureServices: registration => {
                registration.registerInstance<object, object>(createService<object>("area-service"), {});
                throw new Error("broken");
            }
        };

        const services = await new ModuleLoader().load({ bootstrappers: [], modules: [area] });

        expect(readStatuses(services)).toEqual([{ dependencies: [], error: { message: "broken", step: "configureServices" }, name: "area", services: ["area-service"], status: "failed" }]);
    });

    it("records when a module's own import resolved, though another's chunk brought it first", async () => {
        const site = createSite([]);
        const landing = Promise.withResolvers<ModuleInstanceOrConstructor>();
        const loader = new ModuleLoader();

        const loading = loader.load({ bootstrappers: [{ name: "area", load: () => landing.promise }, toBootstrapper("project", site.project)], modules: [site.shell] });
        await vi.waitFor(() => expect(loader.statuses.entries.value.find(entry => entry.name === "project")?.status).toBe("loaded"));
        const broughtAt = performance.now();
        landing.resolve(site.area);

        const area = (await loading).get<IModuleStatusService>(IModuleStatusService).entries.value.find(entry => entry.name === "area");
        expect(area).toEqual({ arrivedAt: expect.any(Number), dependencies: ["shell"], isListed: true, lifecycleMethods: everyMethod, name: "area", status: "loaded" });
        expect(area?.arrivedAt).toBeGreaterThanOrEqual(broughtAt);
    });

    it.each(["initialize", "configureServices", "configure"] as const)("fails a module that throws in %s, and every module that needs it, and loads the rest", async step => {
        vi.spyOn(console, "error").mockImplementation(() => undefined);
        const calls: string[] = [];
        const site = createSite(calls);
        const broken = (): never => {
            throw new Error(`broken in ${step}`);
        };
        const area: IModule = {
            name: "area",
            dependencies: [site.shell],
            configure: step === "configure" ? broken : undefined,
            configureServices: step === "configureServices" ? broken : undefined,
            initialize: step === "initialize" ? broken : undefined
        };
        const project: IModule = { name: "project", dependencies: [area] };
        const other = createModule(calls, "other", [site.shell]);

        const services = await new ModuleLoader().load({ bootstrappers: [toBootstrapper("area", area), toBootstrapper("project", project), toBootstrapper("other", other)], modules: [site.shell] });

        expect(readStatuses(services).filter(entry => entry.status === "failed")).toEqual([
            { dependencies: ["shell"], error: { message: `broken in ${step}`, step }, name: "area", status: "failed" },
            // the project's chunk loads after the area's has failed, so it fails at its first step
            { dependencies: ["area"], error: { message: "It needs area, which failed.", step: "initialize" }, name: "project", status: "failed" }
        ]);
        expect(calls.at(-1)).toBe("other configure");
    });

    it("fails a module whose bootstrapper names it otherwise, one that needs itself, and one that binds settings", async () => {
        vi.spyOn(console, "error").mockImplementation(() => undefined);
        const site = createSite([]);
        const looped: IModule = { name: "loop", get dependencies() { return [this]; } };
        const configured: IModule = { name: "configured", initialize: ({ settings }) => settings.bindToOptions(createOptions("configured-options")) };

        const services = await new ModuleLoader().load({
            bootstrappers: [toBootstrapper("tools", site.area), toBootstrapper("loop", looped), toBootstrapper("configured", configured)],
            modules: [site.shell]
        });

        expect(readStatuses(services).slice(2)).toEqual([
            { error: { message: "The bootstrapper of tools imports a module named area.", step: "import" }, name: "tools", status: "failed" },
            { error: { message: "Circular dependency has been detected with module loop", step: "import" }, name: "loop", status: "failed" },
            { dependencies: [], error: { message: "The site's modules have no settings to bind.", step: "initialize" }, name: "configured", status: "failed" }
        ]);
    });

    it("rejects when a module of the main bundle can't be put in order, as shrub does, since the site can't start without it", async () => {
        const looped: IModule = { name: "loop", get dependencies() { return [this]; } };

        await expect(new ModuleLoader().load({ bootstrappers: [], modules: [looped] })).rejects.toThrow("Circular dependency has been detected with module loop");
    });
});
