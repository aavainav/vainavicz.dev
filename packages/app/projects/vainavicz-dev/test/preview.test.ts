import { act, createElement } from "react";
import { describe, expect, it, vi } from "vitest";
import { ControlPanelService } from "@app/control-panel";
import { IProjectService, CompileService, ProjectService } from "@areas/workspace";
import { ServicesContext } from "@common/react";
import { createServices, mount, waitFor } from "@common/testing";

import Preview from "../src/components/preview";
import { ICompositionService, CompositionService } from "../src/services/composition";
import { source } from "../src/source";
import { edit } from "./main";

/** Defines a drawn preview: the composition service it reads with, where it drew, and how to draw it again. */
interface IDrawnPreview {
    /** The composition service it reads the file with, to watch what it reads. */
    readonly compositionService: CompositionService;
    /** The element the preview drew in. */
    readonly container: HTMLElement;

    /** Draws the preview again with the file as the visitor next has it, as the editor does on each key. */
    redraw: (file: string) => void;
}

/** main.tsx with atom.forms' bootstrapper taken out. */
const withoutAtomForms = edit(["        AtomFormsProjectBootstrapper,\n", ""]);

/** Draws the preview of the file given, over a real composition service and the compile service and control panel it uses (every module on), and the workspace's projects, none registered. */
function draw(file: string): IDrawnPreview {
    const compositionService = new CompositionService(new CompileService(), new ControlPanelService());
    const services = createServices(registration => {
        registration.registerInstance<ICompositionService, CompositionService>(ICompositionService, compositionService);
        registration.registerInstance<IProjectService, ProjectService>(IProjectService, new ProjectService());
    });
    const preview = (next: string) => createElement(ServicesContext.Provider, { value: services }, createElement(Preview, { source: next }));
    const { container, render } = mount(preview(file));
    return { compositionService, container, redraw: next => render(preview(next)) };
}

/** Clicks the star of the module named. */
function click(container: HTMLElement, name: string): void {
    act(() => container.querySelector(`#vainavicz-dev-preview__star-${name}`)!.dispatchEvent(new MouseEvent("click", { bubbles: true })));
}

/** The names of the modules the chart has a star for. */
function readStars(container: HTMLElement): string[] {
    return [...container.querySelectorAll("[id^='vainavicz-dev-preview__star-']")].map(star => star.id.replace("vainavicz-dev-preview__star-", ""));
}

/** What the bar says the preview shows. */
function readStatus(container: HTMLElement): string | null | undefined {
    return container.querySelector("#vainavicz-dev-preview__status")?.textContent;
}

/** Waits for the bar to say what is given; the first reading loads sucrase, so it waits longer than the usual second. */
function waitForStatus(container: HTMLElement, status: string): Promise<void> {
    return waitFor(() => readStatus(container) === status, `The preview never said "${status}".`, 5000);
}

describe("Preview", () => {
    it("reads main.tsx as written at once, then draws a star per module it loads, saying under them what it lists and that it is styled", async () => {
        const { container } = draw(source);
        expect(container.querySelector(".workspace__hint")?.textContent).toBe("Reading main.tsx…");

        await waitForStatus(container, "As written");
        expect(readStars(container)).toHaveLength(11);
        expect(container.querySelector("figcaption")?.textContent).toBe("main.tsx lists 7 bootstrappers · 11 modules load · styled by @common/ui/theme/_main.scss");
    });

    it("counts one bootstrapper in the singular, and says when the site goes unstyled", async () => {
        const { container } = draw(edit(
            ["        AtomFormsProjectBootstrapper,\n", ""],
            ["        AtomWorkbenchProjectBootstrapper,\n", ""],
            ["        ControlPanelProjectBootstrapper,\n", ""],
            ["        RecordsBotProjectBootstrapper,\n", ""],
            ["        ShrubCoreProjectBootstrapper,\n", ""],
            ["        VainaviczDevProjectBootstrapper\n", ""],
            ["import \"@common/ui/theme/_main.scss\";\n", ""]
        ));

        await waitForStatus(container, "Your edit");
        expect(container.querySelector("figcaption")?.textContent).toBe("main.tsx lists 1 bootstrapper · 5 modules load · unstyled, as it doesn't import @common/ui/theme/_main.scss");
    });

    it("says when main.tsx never starts the workbench", async () => {
        const { container } = draw(edit(["await WorkbenchBootstrapper.start(", "void ("]));

        await waitForStatus(container, "Your edit");
        expect(container.querySelector(".workspace__hint")?.textContent).toBe("main.tsx never starts the workbench, so nothing loads.");
        expect(readStars(container)).toEqual([]);
    });

    it("says what stopped main.tsx from being read", async () => {
        const { container } = draw(edit(["await WorkbenchBootstrapper.start(", "throw new Error(\"no site today\");\nawait WorkbenchBootstrapper.start("]));

        await waitForStatus(container, "Error");
        expect(container.querySelector("#vainavicz-dev-preview__problem")?.textContent).toBe("no site today");
        expect(readStars(container)).toEqual([]);
    });

    it("reads an edit once typing pauses, not at every key: Updating… until its chart is drawn, then Your edit, and As written once it is put back", async () => {
        const { compositionService, container, redraw } = draw(source);
        await waitForStatus(container, "As written");
        const compose = vi.spyOn(compositionService, "compose");

        // a key on the way to the edit, half a name that would fail if it were read
        redraw(edit(["        AtomFormsProjectBootstrapper,\n", "        AtomFormsProject\n"]));
        redraw(withoutAtomForms);
        expect(readStatus(container)).toBe("Updating…");

        await waitForStatus(container, "Your edit");
        expect(compose.mock.calls).toEqual([[withoutAtomForms]]);
        expect(readStars(container)).not.toContain("project-atom-forms");

        redraw(source);
        await waitForStatus(container, "As written");
        expect(readStars(container)).toContain("project-atom-forms");
    });

    it("keeps the last good chart when an edit fails, saying what went wrong under the bar, until an edit reads again", async () => {
        const { container, redraw } = draw(source);
        await waitForStatus(container, "As written");

        redraw(edit(["import \"@common/ui/theme/_main.scss\";", "import \"@common/ui/theme/_main.scss\";\nimport \"lodash\";"]));
        await waitForStatus(container, "Error");
        expect(container.querySelector("#vainavicz-dev-preview__problem")?.textContent).toMatch(/; not lodash\.$/);
        expect(readStars(container)).toHaveLength(11);

        redraw(withoutAtomForms);
        await waitForStatus(container, "Your edit");
        expect(container.querySelector("#vainavicz-dev-preview__problem")?.textContent).toBe("");
        expect(readStars(container)).toHaveLength(10);
    });

    it("keeps a star chosen through an edit while its module loads, and lets go of it once an edit takes the module out", async () => {
        const { container, redraw } = draw(source);
        const name = () => container.querySelector(".constellation__details-name")?.textContent;
        await waitForStatus(container, "As written");
        click(container, "project-atom-forms");

        redraw(edit(["        ShrubCoreProjectBootstrapper,\n", ""]));
        await waitForStatus(container, "Your edit");
        expect(name()).toBe("project-atom-forms");

        redraw(withoutAtomForms);
        await waitForStatus(container, "Your edit");
        expect(container.querySelector("#vainavicz-dev-preview__details")?.textContent).toBe("Choose a star to read what its package does.");
        expect(container.querySelector(".constellation__chosen")).toBeNull();
    });

    it("shows the chosen star's details under the caption, and how to choose one again when it is let go or closed", async () => {
        const { container } = draw(source);
        const hint = "Choose a star to read what its package does.";
        const details = () => container.querySelector("#vainavicz-dev-preview__details")?.textContent;

        await waitForStatus(container, "As written");
        expect(details()).toBe(hint);

        click(container, "workspace");
        expect(container.querySelector(".constellation__details-name")?.textContent).toBe("workspace");
        expect(container.querySelector("#vainavicz-dev-preview__star-workspace .constellation__chosen")).not.toBeNull();

        click(container, "workspace");
        expect(details()).toBe(hint);

        click(container, "react");
        act(() => container.querySelector<HTMLButtonElement>("#vainavicz-dev-preview__close")!.click());
        expect(details()).toBe(hint);
        expect(container.querySelector(".constellation__chosen")).toBeNull();
    });
});
