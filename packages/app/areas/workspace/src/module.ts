import { createConfig, IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration } from "@shrub/core";
import { IDevtoolsConfiguration } from "@app/devtools";
import { IWorkbenchConfiguration, WorkbenchModule } from "@app/workbench";

import { IProject } from "./models/project";
import { ICompileService, IDraftService, IHighlightService, IProjectService, IRecordService, ITabService, CompileService, DraftService, HighlightService, ProjectService, RecordService, TabService } from "./services";

export const IWorkspaceConfiguration = createConfig<IWorkspaceConfiguration>();

/** Defines how a project plugs into the workspace. */
export interface IWorkspaceConfiguration {
    /** Registers a project: its entry in the manifest, and its file in the editor at `/project/<id>`. */
    registerProject: (project: IProject) => void;
}

/** Defines the workspace, the IDE every project opens in: the overview and the manifest in the explorer, and the open file in the editor. */
export class WorkspaceModule implements IModule {
    readonly name = "workspace";
    readonly dependencies = [WorkbenchModule];

    initialize({ config }: IModuleInitializer): void {
        config(IWorkspaceConfiguration).register(({ services }: IModuleConfigurator) => ({
            registerProject: project => services.get<IProjectService>(IProjectService).registerProject(project)
        }));
    }

    configureServices(registration: IServiceRegistration): void {
        registration.register<ICompileService, CompileService>(ICompileService, CompileService);
        registration.register<IDraftService, DraftService>(IDraftService, DraftService);
        registration.register<IHighlightService, HighlightService>(IHighlightService, HighlightService);
        registration.register<IProjectService, ProjectService>(IProjectService, ProjectService);
        registration.register<IRecordService, RecordService>(IRecordService, RecordService);
        registration.register<ITabService, TabService>(ITabService, TabService);
    }

    async configure({ config, next, services }: IModuleConfigurator): Promise<void> {
        const devtools = config.get<IDevtoolsConfiguration>(IDevtoolsConfiguration);
        const workbench = config.get<IWorkbenchConfiguration>(IWorkbenchConfiguration);

        // registered before the projects configure, so the log hears each batch of records ahead of the records bot,
        // which listens from the moment it is made, and a cause is logged before its effect
        devtools.registerEvent<IRecordService, ReadonlyArray<unknown>>(IRecordService, recordService => recordService.onReceived, records => records.length === 1 ? "1 record" : `${records.length} records`);
        devtools.registerEvent<ITabService, IProject[]>(ITabService, tabService => tabService.onChanged, projects => projects.length === 0 ? "overview.md alone" : projects.map(project => project.id).join(", "));

        // every project registers here, so the manifest can list them all
        await next();

        workbench.registerArea({
            name: "workspace",
            menu: {
                items: [{ href: "/", title: "overview.md" }],
                order: 1,
                route: { index: true, lazy: () => import("./components/overview").then(module => ({ Component: module.default })) },
                title: "Workspace"
            }
        });

        const projects = services.get<IProjectService>(IProjectService).getProjects();
        workbench.registerArea({
            name: "manifest",
            menu: {
                items: projects.map(project => ({ href: `/project/${project.id}`, title: project.title })),
                order: 2,
                route: { path: "project/:id", lazy: () => import("./components/project").then(module => ({ Component: module.default })) },
                title: "Manifest"
            }
        });
    }
}
