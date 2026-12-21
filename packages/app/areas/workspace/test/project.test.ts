import { act, createElement } from "react";
import { afterEach, describe, expect, it } from "vitest";

import { waitFor } from "@common/testing";

import { IProject } from "../src/models/project";
import { drawWorkspace } from "./draw-workspace";

/** atom.forms, with a two-line file and a preview of one paragraph. */
const project: IProject = {
    file: { name: "forms/main.tsx", source: "import { setup } from \"@forms/core\";\nawait setup();" },
    id: "forms",
    kind: "lib",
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

        expect(container.querySelector("#workspace-tabs__forms .workspace__tab-link")?.textContent).toBe("forms/main.tsx");
        const lines = [...container.querySelectorAll("#workspace-code .code__line")];
        expect(lines.map(line => [line.querySelector(".code__number")?.textContent, line.querySelector(".code__text")?.textContent]))
            .toEqual([["1", "import { setup } from \"@forms/core\";"], ["2", "await setup();"]]);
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

    it("takes its entries out of the status bar when the visitor moves on", async () => {
        const { router, statusService } = await drawWorkspace("/project/forms", [project]);

        await act(() => router.navigate("/project/nowhere"));

        expect(statusService.entries).toEqual([]);
    });
});
