import { createConfig, IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration } from "@shrub/core";
import { IDevtoolsConfiguration } from "@app/devtools";
import { IWorkbenchConfiguration, IWorkbenchMenuItem, WorkbenchModule } from "@app/workbench";

import { IProject } from "./models/project";
import { ICompileService, IDraftService, IHighlightService, IProjectService, IRecordService, ITabService, CompileService, DraftService, HighlightService, ProjectService, RecordService, TabService } from "./services";

export const IWorkspaceConfiguration = createConfig<IWorkspaceConfiguration>();

/** Defines how a project plugs into the workspace. */
export interface IWorkspaceConfiguration {
    /** Registers a project: its entry in the manifest, and its file in the editor at `/project/<id>`. A project can register at any time; the workspace lists it from then on. */
    registerProject: (project: IProject) => void;
}

/** The manifest's links: one per project, in manifest order. */
function toManifestItems(projects: IProject[]): IWorkbenchMenuItem[] {
    return projects.map(project => ({ href: `/project/${project.id}`, title: project.title }));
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

    configure({ config, services }: IModuleConfigurator): void {
        const devtools = config.get<IDevtoolsConfiguration>(IDevtoolsConfiguration);
        const workbench = config.get<IWorkbenchConfiguration>(IWorkbenchConfiguration);

        // registered before anything else listens, so the log hears each event first and a cause is logged before its
        // effect: a project registering before the tab it brings back (the tab service listens once it is made, by its
        // own registration below), and a batch of records before the records bot, which the projects make, posts it
        devtools.registerEvent<IProjectService, IProject>(IProjectService, projectService => projectService.onRegistered, project => project.id);
        devtools.registerEvent<IRecordService, ReadonlyArray<unknown>>(IRecordService, recordService => recordService.onReceived, records => records.length === 1 ? "1 record" : `${records.length} records`);
        devtools.registerEvent<ITabService, IProject[]>(ITabService, tabService => tabService.onChanged, projects => projects.length === 0 ? "overview.md alone" : projects.map(project => project.id).join(", "));

        workbench.registerArea({
            name: "workspace",
            menu: {
                items: [{ href: "/", title: "overview.md" }],
                order: 1,
                route: { index: true, load: () => import("./components/overview") },
                title: "Workspace"
            }
        });

        // the manifest lists the projects registered so far, and links each one as it registers
        const projectService = services.get<IProjectService>(IProjectService);
        workbench.registerArea({
            name: "manifest",
            menu: {
                items: toManifestItems(projectService.getProjects()),
                order: 2,
                route: { path: "project/:id", load: () => import("./components/project") },
                title: "Manifest"
            }
        });
        projectService.onRegistered(() => workbench.setMenuItems("manifest", toManifestItems(projectService.getProjects())));
    }
}
