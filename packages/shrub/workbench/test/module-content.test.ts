import React, { act, createElement, useState } from "react";
import { describe, expect, it, vi } from "vitest";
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

    it("says a demo stopped working in the demo's place alone, whether it throws at once or later", () => {
        vi.spyOn(console, "error").mockImplementation(() => undefined);
        const BreakingDemo = (): React.JSX.Element => {
            const [isBroken, setIsBroken] = useState(false);
            if (isBroken) {
                throw new Error("broken");
            }

            return createElement("button", { onClick: () => setIsBroken(true), type: "button" }, "Break");
        };
        const BrokenDemo = (): React.JSX.Element => {
            throw new Error("broken");
        };
        const said = "This demo stopped working. Everything else still works.";

        const breaking = mount(createElement(ModuleContent, { page: { demo: BreakingDemo, description: "Breaks later." } })).container;
        expect(breaking.querySelector("#workbench-module__demo")!.textContent).toBe("Break");
        act(() => breaking.querySelector("button")!.click());
        expect(breaking.querySelector("#workbench-module__demo")!.textContent).toBe(said);
        expect(breaking.querySelector("#workbench-module__description")!.textContent).toBe("Breaks later.");

        const broken = mount(createElement(ModuleContent, { page: { demo: BrokenDemo, description: "Breaks at once." } })).container;
        expect(broken.querySelector("#workbench-module__demo")!.textContent).toBe(said);
        expect(broken.querySelector("#workbench-module__description")!.textContent).toBe("Breaks at once.");
    });

    it("has no part for code or a demo a module doesn't have", () => {
        const { container } = mount(createElement(ModuleContent, { page: { description: "Only words." } }));

        expect(readTitles(container)).toEqual([]);
        expect(container.textContent).toBe("Only words.");
    });
});
