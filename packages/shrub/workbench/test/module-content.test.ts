import { createElement } from "react";
import { describe, expect, it } from "vitest";
import { mount } from "@common/testing";

import { ModuleContent } from "../src/components/module-content";

/** The titles of the parts drawn. */
function readTitles(container: HTMLElement): (string | null)[] {
    return [...container.querySelectorAll("h2")].map(title => title.textContent);
}

describe("ModuleContent", () => {
    it("shows what a module is for, its code as written and its demo at work", () => {
        const sample = "services.get(IExampleService)\n    .run(<Example />);";
        const { container } = mount(createElement(ModuleContent, { page: { demo: () => createElement("button", { type: "button" }, "Run"), description: "Runs an example.", sample } }));

        expect(container.querySelector("#workbench-module__description")!.textContent).toBe("Runs an example.");
        expect(readTitles(container)).toEqual(["Use it", "Demo"]);
        expect(container.querySelector("#workbench-module__sample")!.textContent).toBe(sample);
        expect(container.querySelector("#workbench-module__demo button")!.textContent).toBe("Run");
    });

    it("has no part for code or a demo a module doesn't have", () => {
        const { container } = mount(createElement(ModuleContent, { page: { description: "Only words." } }));

        expect(readTitles(container)).toEqual([]);
        expect(container.textContent).toBe("Only words.");
    });
});
