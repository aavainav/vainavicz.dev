import { IModuleConfigurationType } from "@shrub/core";
import { describe, expect, it, vi, Mock } from "vitest";
import { IDevtoolsConfiguration } from "@app/devtools";
import { IWorkbenchArea, IWorkbenchConfiguration, IWorkbenchMenuItem } from "@app/workbench";
import { createServices, fakeConfigurator } from "@common/testing";

import { IProject } from "../src/models/project";
import { WorkspaceModule } from "../src/module";
import { IProjectService } from "../src/services";

/** Defines the workspace configured: its project service, and what it handed the devtools and the workbench. */
interface IConfiguredWorkspace {
    /** The project service, for projects to register with. */
    readonly projectService: IProjectService;
    /** The workbench's `registerArea`, recording each area registered. */
    readonly registerArea: Mock<(area: IWorkbenchArea) => void>;
    /** The devtools' `registerEvent`, recording each service whose event it logs. */
    readonly registerEvent: Mock;
    /** The workbench's `setMenuItems`, recording each area's links as they change. */
    readonly setMenuItems: Mock<(name: string, items: IWorkbenchMenuItem[]) => void>;
}

/** A project with an empty file. */
function createProject(id: string, title: string, order: number): IProject {
    return { file: { name: `${id}/main.tsx`, source: "" }, id, kind: "lib", note: "", order, preview: async () => ({ default: () => null }), title };
}

/** Configures the workspace as the loader does, over real services, with the devtools' and the workbench's configurations faked to record what it hands them. */
function configureWorkspace(): IConfiguredWorkspace {
    const module = new WorkspaceModule();
    const services = createServices(registration => module.configureServices(registration));
    const configured = { projectService: services.get<IProjectService>(IProjectService), registerArea: vi.fn(), registerEvent: vi.fn(), setMenuItems: vi.fn() };
    const configurations = new Map<symbol, unknown>([
        [IDevtoolsConfiguration.key, { registerEvent: configured.registerEvent }],
        [IWorkbenchConfiguration.key, { registerArea: configured.registerArea, setMenuItems: configured.setMenuItems }]
    ]);

    module.configure({ ...fakeConfigurator({ services }), config: { get: <T>(type: IModuleConfigurationType<T>): T => configurations.get(type.key) as T } });
    return configured;
}

describe("WorkspaceModule", () => {
    it("registers its services' events with the devtools, its projects' first, so the log hears a project before the tab it brings back", () => {
        const { registerEvent } = configureWorkspace();

        expect(registerEvent.mock.calls.map(([service]) => service.key)).toEqual(["workspace-project-service", "workspace-record-service", "workspace-tab-service"]);
    });

    it("registers its two areas at once, the manifest with the projects registered so far", () => {
        const { registerArea } = configureWorkspace();

        expect(registerArea.mock.calls.map(([area]) => [area.name, area.menu.items])).toEqual([["workspace", [{ href: "/", title: "overview.md" }]], ["manifest", []]]);
    });

    it("links each project in the manifest as it registers, in manifest order", () => {
        const { projectService, setMenuItems } = configureWorkspace();

        projectService.registerProject(createProject("atom-workbench", "atom.workbench", 2));
        projectService.registerProject(createProject("atom-forms", "atom.forms", 1));

        expect(setMenuItems.mock.calls).toEqual([
            ["manifest", [{ href: "/project/atom-workbench", title: "atom.workbench" }]],
            ["manifest", [{ href: "/project/atom-forms", title: "atom.forms" }, { href: "/project/atom-workbench", title: "atom.workbench" }]]
        ]);
    });
});
