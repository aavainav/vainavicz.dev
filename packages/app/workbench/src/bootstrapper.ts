import { ModuleInstanceOrConstructor, ModuleLoader } from "@shrub/core";

import { WorkbenchModule } from "./module";

/** Defines what every area exports: the lazy import of its module, so each area loads as a chunk of its own. Keep it an arrow function: shrub constructs any function it can, and calls the rest. */
export interface IModuleBootstrapper {
    /** Imports the area's module. */
    (): Promise<ModuleInstanceOrConstructor>;
}

/** Defines the options for starting the workbench. */
export interface IWorkbenchBootstrapperOptions {
    /** The bootstrappers of the areas to load into the workbench. */
    readonly bootstrappers: IModuleBootstrapper[];
}

/** Starts the site: the workbench and every area main.tsx lists. */
export namespace WorkbenchBootstrapper {
    /** Loads the workbench and every area, each area's code downloading as the loader reaches it. */
    export async function start(options: IWorkbenchBootstrapperOptions): Promise<void> {
        // shrub types a lazy import only as a dependency, so one host module depends on the workbench and every area
        await ModuleLoader.load([{ name: "workbench-host", dependencies: [WorkbenchModule, ...options.bootstrappers] }]);
    }
}
