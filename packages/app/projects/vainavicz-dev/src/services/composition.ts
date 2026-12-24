import { createService, Singleton } from "@shrub/core";
import { IWorkbenchBootstrapperOptions, WorkbenchModule } from "@app/workbench";
import { ICompileService } from "@areas/workspace";
import { IModuleBootstrapper, ModuleSorter } from "@common/module-loader";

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
    /** Its name, which the loader knows it by. */
    readonly name: string;
}

/** Defines what a version of main.tsx puts together. */
export interface IComposition {
    /** Whether it starts the workbench at all. */
    readonly isStarted: boolean;
    /** Whether it imports the site's stylesheet. */
    readonly isStyled: boolean;
    /** Every module starting the workbench would load, in the order the loader loads them: each after the modules it needs. None when it never starts. */
    readonly modules: ReadonlyArray<IComposedModule>;
}

/** Defines the service that reads what a version of main.tsx puts together, without starting any of it. */
export interface ICompositionService {
    /** Compiles the file and runs it with `WorkbenchBootstrapper.start` noting the bootstrappers it is given rather than starting them, then follows them as the loader would. Rejects with what went wrong: code that doesn't compile, imports what the site doesn't have or throws, or a module the loader would fail. */
    compose: (source: string) => Promise<IComposition>;
}

/** An async function's constructor: the file runs as the body of one, so it can await at its top level, as main.tsx does. */
const AsyncFunction = Object.getPrototypeOf(async () => undefined).constructor as new (...names: string[]) => (...values: unknown[]) => Promise<void>;

/** The name a package main.tsx can import exports a value under (`WorkspaceBootstrapper`), if any does. */
function toExportName(value: unknown): string | undefined {
    return Object.values(modules).flatMap(exports => Object.entries(exports)).find(([, each]) => each === value)?.[0];
}

/** Runs a version of main.tsx against the site's own packages, with a workbench that notes its bootstrappers and starts nothing, and follows them as the loader would. */
@Singleton
export class CompositionService implements ICompositionService {
    constructor(
        @ICompileService private readonly compileService: ICompileService) {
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

    /** Follows what starting the workbench would load, putting the modules in order with the loader's own `ModuleSorter`: the workbench, then the module each bootstrapper imports, in the order listed, every module after the ones it needs. A module the loader would fail at its import (a loop, a bootstrapper naming another module) is refused in the loader's words. */
    private async follow(bootstrappers: ReadonlyArray<IModuleBootstrapper>): Promise<IComposedModule[]> {
        const sorter = new ModuleSorter();
        sorter.add(WorkbenchModule);

        // every import asked for at once, as the loader asks, then each module put in the order listed
        const arrivals = await Promise.all(bootstrappers.map(async bootstrapper => ({ bootstrapper, module: await bootstrapper.load() })));
        // the modules main.tsx lists, by name, with the name each one's bootstrapper is exported under
        const listed = new Map(arrivals.map(({ bootstrapper, module }) => [sorter.add(module, bootstrapper.name), toExportName(bootstrapper)]));

        return sorter.modules.map(({ module, needs }) => ({ dependencies: needs, isListed: listed.has(module.name), listedAs: listed.get(module.name), name: module.name }));
    }
}
