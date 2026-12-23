import { afterEach, describe, expect, it } from "vitest";
import { ControlPanelService } from "@app/control-panel";
import { CompileService } from "@areas/workspace";

import { CompositionService } from "../src/services/composition";
import { source } from "../src/source";
import { asWritten, edit } from "./main";

describe("CompositionService", () => {
    // every module on, as nothing has been switched off yet
    const compositionService = new CompositionService(new CompileService(), new ControlPanelService());

    afterEach(() => localStorage.clear());

    it("reads main.tsx as written: the workspace and the six projects listed, the workbench and what it needs loaded for them, dependencies first, and styled", async () => {
        expect(await compositionService.compose(source)).toEqual({ isStarted: true, isStyled: true, modules: asWritten });
    });

    it("leaves out a project the control panel has switched off, as the site does", async () => {
        new ControlPanelService().publish(["project-atom-forms"]);
        const switchedOff = new CompositionService(new CompileService(), new ControlPanelService());

        const { modules } = await switchedOff.compose(source);
        expect(modules).toEqual(asWritten.filter(module => module.name !== "project-atom-forms"));
    });

    it("has each project's bootstrapper ask the control panel by its module's own name", async () => {
        const controlPanelService = new ControlPanelService();
        await new CompositionService(new CompileService(), controlPanelService).compose(source);

        // the projects main.tsx lists, in its order: every listed module but the workspace and the control panel's own
        // project, which can't be switched off
        const unswitchable = ["project-control-panel", "workspace"];
        expect(controlPanelService.names).toEqual(asWritten.filter(module => module.isListed && !unswitchable.includes(module.name)).map(module => module.name));
    });

    it("leaves out a project whose bootstrapper is taken out", async () => {
        const { modules } = await compositionService.compose(edit(["        AtomFormsProjectBootstrapper,\n", ""]));
        expect(modules).toEqual(asWritten.filter(module => module.name !== "project-atom-forms"));
    });

    it("keeps the workspace when WorkspaceBootstrapper is taken out, loaded for the projects but no longer listed", async () => {
        const { modules } = await compositionService.compose(edit(["        WorkspaceBootstrapper,\n", ""]));
        expect(modules).toEqual(asWritten.map(module => module.name === "workspace" ? { ...module, isListed: false, listedAs: undefined } : module));
    });

    it("is unstyled when the stylesheet's import is taken out", async () => {
        const { isStyled } = await compositionService.compose(edit(["import \"@common/ui/theme/_main.scss\";\n", ""]));
        expect(isStyled).toBe(false);
    });

    it("starts nothing when main.tsx never starts the workbench", async () => {
        expect(await compositionService.compose(edit(["await WorkbenchBootstrapper.start(", "void ("]))).toEqual({ isStarted: false, isStyled: true, modules: [] });
    });

    it("leaves out a module whose bootstrapper answers nothing", async () => {
        const { modules } = await compositionService.compose(edit(["        ShrubCoreProjectBootstrapper,\n", "        () => undefined,\n"]));
        expect(modules).toEqual(asWritten.filter(module => module.name !== "project-shrub-core"));
    });

    it("draws a module written in the file, listed but under no package's name", async () => {
        const { modules } = await compositionService.compose(edit(
            ["import { WorkspaceBootstrapper } from \"@areas/workspace\";", "import { WorkspaceBootstrapper, WorkspaceModule } from \"@areas/workspace\";"],
            ["// an area", `class ToolsProjectModule {
    readonly name = "project-tools";
    readonly dependencies = [WorkspaceModule];
}

// an area`],
            ["        VainaviczDevProjectBootstrapper\n", "        VainaviczDevProjectBootstrapper,\n        () => async () => ToolsProjectModule\n"]
        ));
        expect(modules).toEqual([...asWritten, { dependencies: ["workspace"], isListed: true, name: "project-tools" }]);
    });

    it("refuses a module that needs itself, as shrub does", async () => {
        const looped = edit(["        VainaviczDevProjectBootstrapper\n", "        VainaviczDevProjectBootstrapper,\n        () => async () => ({ name: \"loop\", get dependencies() { return [this]; } })\n"]);
        await expect(compositionService.compose(looped)).rejects.toThrow("Circular dependency has been detected with module loop");
    });

    it("refuses an import the site doesn't have, naming what main.tsx can import", async () => {
        const withLodash = edit(["import \"@common/ui/theme/_main.scss\";", "import \"@common/ui/theme/_main.scss\";\nimport \"lodash\";"]);
        await expect(compositionService.compose(withLodash)).rejects.toThrow("main.tsx can import @app/workbench, @areas/workspace, @common/ui/theme/_main.scss, @projects/atom-forms, @projects/atom-workbench, @projects/control-panel, @projects/records-bot, @projects/shrub-core, @projects/vainavicz-dev; not lodash.");
    });

    it("rejects with what the file throws", async () => {
        const throwing = edit(["await WorkbenchBootstrapper.start(", "throw new Error(\"no site today\");\nawait WorkbenchBootstrapper.start("]);
        await expect(compositionService.compose(throwing)).rejects.toThrow("no site today");
    });
});
