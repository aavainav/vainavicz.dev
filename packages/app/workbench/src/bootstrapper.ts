import { DevtoolsModule } from "@common/devtools";
import { IModuleBootstrapper, ModuleLoader } from "@common/module-loader";

import { WorkbenchModule } from "./module";

/** Defines the options for starting the workbench. */
export interface IWorkbenchBootstrapperOptions {
    /** The bootstrappers of the modules to load into the workbench. */
    readonly bootstrappers: IModuleBootstrapper[];
}

/** Starts the site: the workbench and every module main.tsx lists. */
export namespace WorkbenchBootstrapper {
    /** Loads the workbench, which draws the site at once, then each module as its chunk lands, every chunk downloading at once. */
    export async function start(options: IWorkbenchBootstrapperOptions): Promise<void> {
        // the devtools before the workbench, which creates the router as it configures: a route added after that is ignored
        await new ModuleLoader().load({ bootstrappers: options.bootstrappers, modules: [DevtoolsModule, WorkbenchModule] });
    }
}
