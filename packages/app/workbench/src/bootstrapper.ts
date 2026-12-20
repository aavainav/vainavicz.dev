import { ModuleInstanceOrConstructor, ModuleLoader } from "@shrub/core";
import { WorkbenchModule } from "./module";

/** Imports an area's module lazily, so each area loads as a chunk of its own. Keep it an arrow function: shrub constructs any function it can, and calls the rest. */
export type ModuleImportFunction = () => Promise<ModuleInstanceOrConstructor>;

/** What every area exports: answers the import for its module, or `undefined` to leave the area out. */
export interface IModuleBootstrapper {
    /** Answers the import for the area's module, or `undefined` to leave it out. */
    (): ModuleImportFunction | undefined;
}

/** Defines the options for starting the workbench. */
export interface IWorkbenchBootstrapperOptions {
    /** The bootstrappers of the areas to load into the workbench. */
    readonly bootstrappers: IModuleBootstrapper[];
}

export namespace WorkbenchBootstrapper {
    /** Loads the workbench and every area whose bootstrapper answers an import. */
    export async function start(options: IWorkbenchBootstrapperOptions): Promise<void> {
        const areas = options.bootstrappers
            .map(bootstrapper => bootstrapper())
            .filter((area): area is ModuleImportFunction => area !== undefined);

        // shrub types a lazy import only as a dependency, so one host module depends on the workbench and every area
        await ModuleLoader.load([{ name: "workbench-host", dependencies: [WorkbenchModule, ...areas] }]);
    }
}
