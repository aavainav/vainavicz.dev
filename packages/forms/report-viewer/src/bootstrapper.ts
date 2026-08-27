import { IModuleSettingsCollection, ModuleDependency, ModuleInstanceOrConstructor, ModuleLoader } from "@shrub/core";
import { ReportViewerModule } from "./module";
import { IReportViewerOptions } from "./options";

/** A function that returns an async module instance or constructor. */
export type ModuleImportFunction = () => Promise<ModuleInstanceOrConstructor>;

export interface IModuleBootstrapper {
    
}

export interface IModuleBootstrapper {
    (): ModuleImportFunction | undefined;
}

/** Defines options for loading the report viewer bootstrapper. */
export interface IReportViewerBootstrapperOptions {
    readonly bootstrappers: IModuleBootstrapper[];
    readonly settings: IModuleSettingsCollection;
}

export namespace ReportViewerBootstrapper {
    export async function start(options: IReportViewerBootstrapperOptions): Promise<void> {
        await ModuleLoader.load({
            modules: [{
                // note: this needs to have the same name as the report-viewer so that the options are properly bound to the settings
                name: "report-viewer",
                initialize: init => init.settings.bindToOptions(IReportViewerOptions)
            }],
            settings: options.settings
        });

        const modules: ModuleDependency[] = [ReportViewerModule];
        for (const bootstrapper of options.bootstrappers) {
            const result = bootstrapper();
            if (result) {
                modules.push(result);
            }
        }

        // finally, load the report-viewer with all the captured dependecies from the bootstrappers
        await ModuleLoader
        .useModules(modules)
        .useSettings(options.settings)
        .load();
    }
}