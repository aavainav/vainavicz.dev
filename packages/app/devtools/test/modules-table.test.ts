import { createElement } from "react";
import { describe, expect, it } from "vitest";
import { IModuleEntry } from "@common/module-loader";
import { mount } from "@common/testing";

import { ModulesTable } from "../src/components/modules-table";

/** Draws the table of the modules given. */
function drawTable(modules: ReadonlyArray<IModuleEntry>): HTMLElement {
    return mount(createElement(ModulesTable, { modules })).container;
}

/** The table's rows, top to bottom, each its cells' text. */
function readRows(container: HTMLElement): (string | null)[][] {
    return [...container.querySelectorAll("tbody tr")].map(row => [...row.querySelectorAll("td")].map(cell => cell.textContent));
}

describe("ModulesTable", () => {
    it("lists each module in the order given: its name, its status, what it needs and when its chunk arrived; one loaded in the ok colour, one loading muted", () => {
        const container = drawTable([
            { name: "devtools", needs: [], status: "loaded" },
            { arrivedAt: 214.6, name: "workspace", needs: ["workbench"], status: "loaded" },
            { name: "project-atom-forms", status: "loading" }
        ]);

        expect([...container.querySelectorAll("th")].map(heading => heading.textContent)).toEqual(["Name", "Status", "Needs", "Arrived"]);
        expect(readRows(container)).toEqual([
            ["devtools", "● loaded", "—", "—"],
            ["workspace", "● loaded", "workbench", "+0.21 s"],
            ["project-atom-forms", "◌ loading", "—", "—"]
        ]);
        expect([...container.querySelectorAll("tbody tr")].map(row => row.className)).toEqual(["panel__row", "panel__row", "panel__row panel__row--loading"]);
        expect(container.querySelector("tbody td:nth-child(2)")?.classList.contains("panel__cell--loaded")).toBe(true);
    });

    it("shows a module that failed in the error colour, with the step it failed at, and under it what was thrown, its stack on request", () => {
        const stack = "TypeError: registerProject is not a function\n    at configure (atom-forms-module.js:1:412)";
        const container = drawTable([{ arrivedAt: 312, error: { message: "registerProject is not a function", stack, step: "configure" }, name: "project-atom-forms", needs: ["workspace"], status: "failed" }]);

        const [row, problem] = container.querySelectorAll("tbody tr");
        expect(row.className).toBe("panel__row panel__row--failed");
        expect(readRows(container)[0]).toEqual(["project-atom-forms", "✕ failed in configure", "workspace", "+0.31 s"]);
        expect(problem.querySelector("td")?.getAttribute("colspan")).toBe("4");
        expect(problem.querySelector(".panel__problem")?.textContent).toBe("registerProject is not a function");
        expect(problem.querySelector("details")?.open).toBe(false);
        expect(problem.querySelector("summary")?.textContent).toBe("Stack");
        expect(problem.querySelector("pre")?.textContent).toBe(stack);
    });

    it("says what was thrown without a stack when what was thrown had none", () => {
        const container = drawTable([{ error: { message: "offline", step: "import" }, name: "workspace", status: "failed" }]);

        expect(readRows(container)[0]).toEqual(["workspace", "✕ failed in import", "—", "—"]);
        expect(container.querySelector(".panel__problem")?.textContent).toBe("offline");
        expect(container.querySelector("details")).toBeNull();
    });
});
