import { IModuleSettingsCollection, ModuleDependency, ModuleInstanceOrConstructor, ModuleLoader } from "@shrub/core";
import { WorkbenchModule } from "./module";
import { IWorkbenchOptions } from "./options";
import { ISessionManager, ISessionStateService, IUserSession, SessionManager, SessionStorageStateService } from "./services";

/** A function that returns an async module instance or constructor. */
export type ModuleImportFunction = () => Promise<ModuleInstanceOrConstructor>;

export interface IModuleBootstrapper {
    (user: IUserSession): ModuleImportFunction | undefined;
}

export interface IModuleBootstrapper {
    (): ModuleImportFunction | undefined;
}

/** Defines options for loading the workbench bootstrapper. */
export interface IWorkbenchBootstrapperOptions {
    readonly bootstrappers: IModuleBootstrapper[];
    readonly settings: IModuleSettingsCollection;
}

export namespace WorkbenchBootstrapper {
    export async function start(options: IWorkbenchBootstrapperOptions): Promise<void> {
        let sessionManager: ISessionManager | undefined;

        // load the bare minimum in order to create an instance of the session manager
        await ModuleLoader.load({
            modules: [{
                // note: this needs to have the same name as the workbench so that the options are properly bound to the settings
                name: "workbench",
                initialize: init => init.settings.bindToOptions(IWorkbenchOptions),
                configureServices: registration => {
                    registration.register<ISessionManager, SessionManager>(ISessionManager, SessionManager);
                    registration.register<ISessionStateService, SessionStorageStateService>(ISessionStateService, SessionStorageStateService);
                },
                configure: ({ services }) => {
                    sessionManager = services.get<ISessionManager>(ISessionManager);
                }
            }],
            settings: options.settings
        });

        if (!sessionManager) {
            throw new Error("Failed to load session manager.");
        }

        // pre-load the session so that module bootstrappers can determine if they should be imported
        await sessionManager.loadSession();
        if (!sessionManager.currentSession) {
            throw new Error("Failed to load current user session.");
        }

        const modules: ModuleDependency[] = [WorkbenchModule];
        for (const bootstrapper of options.bootstrappers) {
            const result = bootstrapper(sessionManager.currentSession!);
            if (result) {
                modules.push(result);
            }
        }

        // finally, load the workbench with all the captured dependecies from the bootstrappers
        await ModuleLoader.configureServices(registration => {
            // the session manager has already loaded the session so re-use it with the workbench
            registration.registerInstance<ISessionManager, ISessionManager>(ISessionManager, sessionManager!);
        })
        .useModules(modules)
        .useSettings(options.settings)
        .load();
    }
}