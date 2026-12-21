/** The text of `shrub-core/main.ts`, the file the workspace shows for @shrub/core: how this site uses it, trimmed from the workspace's own module. */
export const source = `// @shrub/core is Jeremy Vainavicz's module loader and DI container; this site is built on it.
// Below is how, trimmed from the workspace's own module: a module others plug into, and one that does.
import { createConfig, IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration, ModuleLoader } from "@shrub/core";

import { IProject, IProjectService, ProjectService } from "./services";
import { IWorkbenchConfiguration, WorkbenchModule } from "./workbench";

// a configuration: how the modules that depend on the workspace plug into it
export const IWorkspaceConfiguration = createConfig<IWorkspaceConfiguration>();

/** Defines how a project plugs into the workspace. */
export interface IWorkspaceConfiguration {
    /** Registers a project, for the workspace to list. */
    registerProject: (project: IProject) => void;
}

/** The workspace: it holds the projects, and lists them in the workbench's menu. */
export class WorkspaceModule implements IModule {
    readonly name = "workspace";
    readonly dependencies = [WorkbenchModule];

    // 1. initialize: offer the configuration, before any module configures
    initialize({ config }: IModuleInitializer): void {
        config(IWorkspaceConfiguration).register(({ services }: IModuleConfigurator) => ({
            registerProject: project => services.get<IProjectService>(IProjectService).registerProject(project)
        }));
    }

    // 2. configureServices: register the classes the container builds
    configureServices(registration: IServiceRegistration): void {
        registration.register<IProjectService, ProjectService>(IProjectService, ProjectService);
    }

    // 3. configure: the modules after this one configure inside next(), so every project is in once it returns
    async configure({ config, next, services }: IModuleConfigurator): Promise<void> {
        await next();

        const projects = services.get<IProjectService>(IProjectService).getProjects();
        config.get<IWorkbenchConfiguration>(IWorkbenchConfiguration).registerMenu({ items: projects, title: "Manifest" });
    }
}

/** A project: it depends on the workspace, so the workspace goes first at every step. */
export class ShrubCoreProjectModule implements IModule {
    readonly name = "project-shrub-core";
    readonly dependencies = [WorkspaceModule];

    configure({ config }: IModuleConfigurator): void {
        config.get<IWorkspaceConfiguration>(IWorkspaceConfiguration).registerProject({ id: "shrub-core", title: "@shrub/core" });
    }
}

// loads the project, and with it what it depends on: the workspace, and the workbench under that
await ModuleLoader.load([ShrubCoreProjectModule]);`;
