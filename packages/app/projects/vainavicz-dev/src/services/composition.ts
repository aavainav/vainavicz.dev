import { createService, IModule, ModuleConstructor, Singleton } from "@shrub/core";
import { IControlPanelService } from "@app/control-panel";
import { IModuleBootstrapper, IWorkbenchBootstrapperOptions, WorkbenchModule } from "@app/workbench";
import { ICompileService } from "@areas/workspace";

import { modules, stylesheet } from "../modules";

export const ICompositionService = createService<ICompositionService>("vainavicz-dev-composition-service");

/** Defines a module starting the workbench would load, as the chart draws it. */
export interface IComposedModule {
    /** The names of the modules it needs, in the order it lists them. */
    readonly dependencies: ReadonlyArray<string>;
    /** Whether main.tsx lists it, rather than its loading only because another module needs it. */
    readonly isListed: boolean;
    /** The name its package exports the bootstrapper main.tsx lists it by (`WorkspaceBootstrapper`); none when it isn't listed, or its bootstrapper is written in the file. */
    readonly listedAs?: string;
    /** Its name, which shrub knows it by. */
    readonly name: string;
}

/** Defines what a version of main.tsx puts together. */
export interface IComposition {
    /** Whether it starts the workbench at all. */
    readonly isStarted: boolean;
    /** Whether it imports the site's stylesheet. */
    readonly isStyled: boolean;
    /** Every module starting the workbench would load, in the order shrub loads them: each after the modules it needs. None when it never starts. */
    readonly modules: ReadonlyArray<IComposedModule>;
}

/** Defines the service that reads what a version of main.tsx puts together, without starting any of it. */
export interface ICompositionService {
    /** Compiles the file and runs it with `WorkbenchBootstrapper.start` noting the bootstrappers it is given rather than starting them, then follows them as shrub would, each asking the site's control panel. Rejects with what went wrong: code that doesn't compile, imports what the site doesn't have or throws, or modules shrub would refuse. */
    compose: (source: string) => Promise<IComposition>;
}

/** An async function's constructor: the file runs as the body of one, so it can await at its top level, as main.tsx does. */
const AsyncFunction = Object.getPrototypeOf(async () => undefined).constructor as new (...names: string[]) => (...values: unknown[]) => Promise<void>;

/** The module `WorkbenchBootstrapper.start` loads, depending on the workbench and every area: the root of the walk, so shrub refuses a module of its name below it. */
const host = "workbench-host";

/** The name a package main.tsx can import exports a value under (`WorkspaceBootstrapper`), if any does. */
function toExportName(value: unknown): string | undefined {
    return Object.values(modules).flatMap(exports => Object.entries(exports)).find(([, each]) => each === value)?.[0];
}

/** Runs a version of main.tsx against the site's own packages, with a workbench that notes its bootstrappers and starts nothing, and follows them as shrub would. */
@Singleton
export class CompositionService implements ICompositionService {
    constructor(
        @ICompileService private readonly compileService: ICompileService,
        @IControlPanelService private readonly controlPanelService: IControlPanelService) {
    }

    async compose(source: string): Promise<IComposition> {
        const code = await this.compileService.compile(source);
        const imported = new Set<string>();
        let started = undefined as ReadonlyArray<IModuleBootstrapper> | undefined;

        // the workbench as the site has it, except that starting it notes the bootstrappers it is given and starts nothing
        const workbench = {
            ...modules["@app/workbench"],
            WorkbenchBootstrapper: {
                start: async ({ bootstrappers }: IWorkbenchBootstrapperOptions) => {
                    started = [...bootstrappers];
                }
            }
        };
        const requireModule = (name: string): object => {
            if (!Object.hasOwn(modules, name)) {
                throw new Error(`main.tsx can import ${Object.keys(modules).join(", ")}; not ${name}.`);
            }

            imported.add(name);
            return { __esModule: true, ...(name === "@app/workbench" ? workbench : modules[name]) };
        };

        await new AsyncFunction("require", "exports", code)(requireModule, {});
        return { isStarted: started !== undefined, isStyled: imported.has(stylesheet), modules: started ? await this.follow(started) : [] };
    }

    /** Follows what starting the workbench would load, as shrub's `ModuleLoader` does, since its own walk (`expandAndSortModules`) is private: the workbench, then the module of each bootstrapper that answers one, every module after the ones it needs. What shrub refuses is refused in its words. */
    private async follow(bootstrappers: ReadonlyArray<IModuleBootstrapper>): Promise<IComposedModule[]> {
        // the modules made so far, by class, so a class reached again is the same module
        const instances = new Map<unknown, IModule>();
        const toModule = async (dependency: unknown): Promise<IModule> => {
            if (typeof dependency === "function") {
                const known = instances.get(dependency);
                if (known) {
                    return known;
                }

                try {
                    const instance = new (dependency as ModuleConstructor)();
                    if (instance.constructor === dependency) {
                        instances.set(dependency, instance);
                    }

                    return instance;
                } catch {
                    // a function that can't be constructed is an import: shrub calls it, and follows what it answers
                    return toModule(await dependency());
                }
            }

            if (typeof dependency === "object" && dependency !== null) {
                const module = dependency as IModule;
                if (module.name === undefined) {
                    throw new Error(`Object (${dependency.constructor.name}) is not a module.`);
                }

                if (dependency.constructor !== Object) {
                    if (instances.has(dependency.constructor)) {
                        throw new Error(`Duplicate module instances ${module.name}.`);
                    }

                    instances.set(dependency.constructor, module);
                }

                return module;
            }

            throw new Error(`Invalid dependency type (${typeof dependency}).`);
        };

        // every module reached, each added once the modules it needs are
        const sorted: Pick<IComposedModule, "dependencies" | "name">[] = [];
        const visit = async (dependency: unknown, ancestors: ReadonlySet<string>): Promise<string> => {
            const module = await toModule(dependency);
            if (sorted.some(each => each.name === module.name)) {
                return module.name;
            }

            if (ancestors.has(module.name)) {
                throw new Error(`Circular dependency has been detected with module ${module.name}`);
            }

            const dependencies: string[] = [];
            for (const each of module.dependencies ?? []) {
                dependencies.push(await visit(each, new Set([...ancestors, module.name])));
            }

            sorted.push({ dependencies, name: module.name });
            return module.name;
        };

        const root = new Set([host]);
        await visit(WorkbenchModule, root);

        // the modules main.tsx lists, by name, with the name each one's bootstrapper is exported under; each bootstrapper
        // asks the site's control panel, so a module switched off is left out, as the site left it out
        const listed = new Map<string, string | undefined>();
        for (const bootstrapper of bootstrappers) {
            const area = bootstrapper(this.controlPanelService);
            if (area) {
                listed.set(await visit(area, root), toExportName(bootstrapper));
            }
        }

        return sorted.map(module => ({ ...module, isListed: listed.has(module.name), listedAs: listed.get(module.name) }));
    }
}
