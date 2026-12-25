import { IModuleBootstrapper, ModuleLoader } from "@common/module-loader";

import { WorkbenchModule } from "./module";

/** Defines the options for starting the workbench. */
export interface IWorkbenchBootstrapperOptions {
    /** The bootstrappers of the areas and projects to load into the workbench. */
    readonly bootstrappers: IModuleBootstrapper[];
}

/** Starts the site: the workbench and every area main.tsx lists. */
export namespace WorkbenchBootstrapper {
    /** Loads the workbench, which draws the site at once, then each area as its chunk lands, every chunk downloading at once. */
    export async function start(options: IWorkbenchBootstrapperOptions): Promise<void> {
        await new ModuleLoader().load({ bootstrappers: options.bootstrappers, modules: [WorkbenchModule] });
    }
}
