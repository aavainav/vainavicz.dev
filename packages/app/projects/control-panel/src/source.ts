/** The text of `control-panel/bootstrapper.ts`, the file the workspace shows for the control panel: the workbench's own `packages/app/workbench/src/bootstrapper.ts`. */
export const source = `import { ModuleInstanceOrConstructor, ModuleLoader } from "@shrub/core";
import { IControlPanelService, ControlPanelModule } from "@app/control-panel";

import { WorkbenchModule } from "./module";

/** Imports an area's module lazily, so each area loads as a chunk of its own. Keep it an arrow function: shrub constructs any function it can, and calls the rest. */
export type ModuleImportFunction = () => Promise<ModuleInstanceOrConstructor>;

/** Defines what every area exports: answers the import for its module, or \`undefined\` to leave the area out. One the control panel can switch off asks it (\`controlPanel.ifOn\`). */
export interface IModuleBootstrapper {
    /** Answers the import for the area's module, or \`undefined\` to leave it out. */
    (controlPanel: IControlPanelService): ModuleImportFunction | undefined;
}

/** Defines the options for starting the workbench. */
export interface IWorkbenchBootstrapperOptions {
    /** The bootstrappers of the areas to load into the workbench. */
    readonly bootstrappers: IModuleBootstrapper[];
}

/** Starts the site: the control panel first, then the workbench and every area it lets load. */
export namespace WorkbenchBootstrapper {
    /** Loads the control panel, then the workbench and every area whose bootstrapper answers an import, as the control panel says. */
    export async function start(options: IWorkbenchBootstrapperOptions): Promise<void> {
        // the control panel loads first, on its own, since every bootstrapper asks it whether its module is on
        const { services } = await ModuleLoader.load([ControlPanelModule]);
        const controlPanel = services.get<IControlPanelService>(IControlPanelService);
        const areas = options.bootstrappers
            .map(bootstrapper => bootstrapper(controlPanel))
            .filter((area): area is ModuleImportFunction => area !== undefined);

        // then the workbench and every area, given the instance the bootstrappers asked, as it knows the modules they switch;
        // shrub types a lazy import only as a dependency, so one host module depends on the workbench and every area
        await ModuleLoader
            .configureServices(registration => registration.registerInstance<IControlPanelService, IControlPanelService>(IControlPanelService, controlPanel))
            .useModules([{ name: "workbench-host", dependencies: [WorkbenchModule, ...areas] }])
            .load();
    }
}`;
