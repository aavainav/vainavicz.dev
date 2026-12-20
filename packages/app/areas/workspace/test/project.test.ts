import { act, createElement } from "react";
import { afterEach, describe, expect, it } from "vitest";

import { waitFor } from "@common/testing";

import { IProject } from "../src/models/project";
import { drawWorkspace } from "./draw-workspace";

/** atom.forms, with a two-line file, a run that prints two lines, and a preview of one paragraph. */
const project: IProject = {
    file: { name: "forms.project.ts", source: "export class FormsProject {\n}" },
    id: "forms",
    kind: "lib",
    output: ["compiling", "ready"],
    preview: async () => ({ default: () => createElement("p", { id: "forms-preview" }, "drawn") }),
    title: "atom.forms"
};

/** Draws the project route at `path`, with atom.forms registered. */
async function drawProject(path: string): Promise<HTMLElement> {
    return (await drawWorkspace(path, [project])).container;
}

describe("Project", () => {
    afterEach(() => {
        sessionStorage.clear();
    });

    it("opens the project's file: its name in the tab, its code in numbered lines", async () => {
        const container = await drawProject("/project/forms");

        expect(container.querySelector("#workspace-tabs__forms .workspace__tab-link")?.textContent).toBe("forms.project.ts");
        const lines = [...container.querySelectorAll("#workspace-code .code__line")];
        expect(lines.map(line => [line.querySelector(".code__number")?.textContent, line.querySelector(".code__text")?.textContent]))
            .toEqual([["1", "export class FormsProject {"], ["2", "}"]]);
    });

    it("names its file and the file's length in the status bar", async () => {
        const { statusService } = await drawWorkspace("/project/forms", [project]);

        expect(statusService.entries).toEqual(["forms.project.ts", "2 lines · TypeScript"]);
    });

    it("asks to be run before it has, in both of the panel's tabs", async () => {
        const container = await drawProject("/project/forms");
        const body = (): string | null | undefined => container.querySelector("#workspace-panel__body")?.textContent;

        expect(body()).toBe("Press ▶ Run to run forms.project.ts.");
        act(() => container.querySelector<HTMLButtonElement>("#workspace-panel__preview")!.click());
        expect(body()).toBe("Run forms.project.ts to see what it draws.");
    });

    it("runs the project: prints its output, then shows what it draws", async () => {
        const container = await drawProject("/project/forms");

        act(() => container.querySelector<HTMLButtonElement>("#workspace-project__run")!.click());
        expect(container.querySelector("#workspace-project__run")?.hasAttribute("disabled")).toBe(true);

        await waitFor(() => container.querySelector("#forms-preview") !== null);
        act(() => container.querySelector<HTMLButtonElement>("#workspace-panel__output")!.click());

        const lines = [...container.querySelectorAll("#workspace-panel__body .panel__line")].map(line => line.textContent);
        expect(lines).toEqual(["> run forms.project.ts", "compiling", "ready"]);
    });

    it("draws not-found for an id no project has", async () => {
        const container = await drawProject("/project/nowhere");

        expect(container.querySelector("#workbench-not-found")?.textContent).toContain("/project/nowhere");
    });

    it("takes its entries out of the status bar when the visitor moves on", async () => {
        const { router, statusService } = await drawWorkspace("/project/forms", [project]);

        await act(() => router.navigate("/project/nowhere"));

        expect(statusService.entries).toEqual([]);
    });
});
