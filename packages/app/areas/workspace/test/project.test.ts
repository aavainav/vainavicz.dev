import { act, createElement } from "react";
import { afterEach, describe, expect, it } from "vitest";
import { StorageService } from "@app/workbench";
import { unmountAll, waitFor } from "@common/testing";

import { IProject, IProjectPreviewProps } from "../src/models/project";
import { DraftService } from "../src/services";
import { drawWorkspace } from "./draw-workspace";

/** atom.forms, with a two-line file and a preview of one paragraph. */
const project: IProject = {
    file: { name: "forms/main.tsx", source: "import { setup } from \"@forms/core\";\nawait setup();" },
    id: "forms",
    kind: "lib",
    note: "A form engine.",
    preview: async () => ({ default: () => createElement("p", { id: "forms-preview" }, "drawn") }),
    title: "atom.forms"
};

/** atom.forms, its file one the visitor can edit. */
const editable: IProject = { ...project, file: { ...project.file, editable: true } };

/** Draws the project route at `path`, with atom.forms registered. */
async function drawProject(path: string): Promise<HTMLElement> {
    return (await drawWorkspace(path, [project])).container;
}

/** The box the visitor edits the file in. */
function toInput(container: HTMLElement): HTMLTextAreaElement {
    return container.querySelector<HTMLTextAreaElement>("#workspace-code__input")!;
}

/** Each of the file's lines, as its number and its text. */
function toLines(container: HTMLElement): (string | null | undefined)[][] {
    return [...container.querySelectorAll("#workspace-code .code__line")].map(line => [line.querySelector(".code__number")?.textContent, line.querySelector(".code__text")?.textContent]);
}

/** Types over the file in the box, as the visitor would: through the box's own setter, since React tracks the value it last set, then the input the browser raises. */
function type(container: HTMLElement, source: string): void {
    const input = toInput(container);
    act(() => {
        Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")!.set!.call(input, source);
        input.dispatchEvent(new Event("input", { bubbles: true }));
    });
}

describe("Project", () => {
    afterEach(() => {
        sessionStorage.clear();
    });

    it("opens the project's file: its name in the tab, its code in numbered lines", async () => {
        const container = await drawProject("/project/forms");

        expect(container.querySelector("#workspace-tabs__forms .workspace__tab-link")?.textContent).toBe("forms/main.tsx");
        expect(toLines(container)).toEqual([["1", "import { setup } from \"@forms/core\";"], ["2", "await setup();"]]);
    });

    it("lets the visitor edit a file that can be edited, its colours, line numbers and status bar following", async () => {
        const { container, statusService } = await drawWorkspace("/project/forms", [editable]);
        expect(container.querySelector(".workspace__file .workspace__bar span")?.textContent).toBe("Editable");

        type(container, "await setup();\nawait start();\nrender();");

        expect(toLines(container)).toEqual([["1", "await setup();"], ["2", "await start();"], ["3", "render();"]]);
        expect(container.querySelector("#workspace-code .code__token--keyword")?.textContent).toBe("await");
        expect(statusService.entries).toEqual(["forms/main.tsx", "3 lines · TypeScript"]);
        expect(container.querySelector(".workspace__file .workspace__bar span")?.textContent).toBe("Edited");
    });

    it("draws the preview with the file as the visitor has it", async () => {
        const echoing: IProject = { ...editable, preview: async () => ({ default: ({ source }: IProjectPreviewProps) => createElement("p", { id: "forms-preview" }, source) }) };
        const { container } = await drawWorkspace("/project/forms", [echoing]);
        await waitFor(() => container.querySelector("#forms-preview") !== null);
        expect(container.querySelector("#forms-preview")?.textContent).toBe(project.file.source);

        type(container, "await setup();");

        expect(container.querySelector("#forms-preview")?.textContent).toBe("await setup();");
    });

    it("keeps an edit for the session, and Reset puts the file back as written", async () => {
        type((await drawWorkspace("/project/forms", [editable])).container, "await setup();");
        unmountAll();
        const { container } = await drawWorkspace("/project/forms", [editable]);
        expect(toInput(container).value).toBe("await setup();");

        act(() => container.querySelector<HTMLButtonElement>("#workspace-reset")!.click());

        expect(toInput(container).value).toBe(project.file.source);
        expect(container.querySelector<HTMLButtonElement>("#workspace-reset")?.disabled).toBe(true);
        expect(new DraftService(new StorageService()).get("forms")).toBeUndefined();
    });

    it("leaves a file that can't be edited read-only: no box, no bar, and no edit kept for it", async () => {
        new DraftService(new StorageService()).set("forms", "await setup();");

        const container = await drawProject("/project/forms");

        expect(toInput(container)).toBeNull();
        expect(container.querySelector(".workspace__file .workspace__bar")).toBeNull();
        expect(container.querySelector("#workspace-code .code__lines")?.hasAttribute("aria-hidden")).toBe(false);
        expect(toLines(container)).toHaveLength(2);
    });

    it("names its file and the file's length in the status bar", async () => {
        const { statusService } = await drawWorkspace("/project/forms", [project]);

        expect(statusService.entries).toEqual(["forms/main.tsx", "2 lines · TypeScript"]);
    });

    it("draws what the project draws beside its file", async () => {
        const container = await drawProject("/project/forms");

        await waitFor(() => container.querySelector("#workspace-preview #forms-preview") !== null);
        expect(container.querySelector("#workspace-preview")?.textContent).toBe("drawn");
    });

    it("draws not-found for an id no project has", async () => {
        const container = await drawProject("/project/nowhere");

        expect(container.querySelector("#workbench-not-found")?.textContent).toContain("/project/nowhere");
    });

    it("opens a project that registers after its page was drawn, in place of not-found", async () => {
        const { container, projectService } = await drawWorkspace("/project/forms", []);
        expect(container.querySelector("#workbench-not-found")).not.toBeNull();

        act(() => projectService.registerProject(project));

        expect(container.querySelector("#workbench-not-found")).toBeNull();
        expect(container.querySelector("#workspace-tabs__forms .workspace__tab-link")?.textContent).toBe("forms/main.tsx");
    });

    it("takes its entries out of the status bar when the visitor moves on", async () => {
        const { router, statusService } = await drawWorkspace("/project/forms", [project]);

        await act(() => router.navigate("/project/nowhere"));

        expect(statusService.entries).toEqual([]);
    });
});
