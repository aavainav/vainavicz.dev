import { act } from "react";
import { describe, expect, it, vi } from "vitest";

import { createTestModule, startSite } from "./start-site";

/** What the page says of its modules: each one in the list, then the footer's count. */
function readPage(): unknown[] {
    return [[...document.querySelectorAll("#workbench-home li")].map(row => row.textContent), document.querySelector("#workbench-footer__count")?.textContent];
}

/** What the panel under the shrub says: the name, then each fact. */
function readDetails(): (string | null)[] {
    return [...document.querySelectorAll("#workbench-details p, #workbench-details dd")].map(element => element.textContent);
}

describe("WorkbenchBootstrapper", () => {
    it("draws the shell before any module has arrived, listing every one, in main.tsx's order, as loading", async () => {
        await startSite(createTestModule("first"), createTestModule("second"));

        expect(readPage()).toEqual([["first Loading", "second Loading"], "0 of 2 modules loaded"]);
    });

    it("lists the modules by category, in the categories' order, leaving out one with none", async () => {
        await startSite(createTestModule("bus", "events"), createTestModule("button"), createTestModule("router", "routing"), createTestModule("theme"));

        const groups = [...document.querySelectorAll("#workbench-home section")].map(group => [group.querySelector("h2")!.textContent, [...group.querySelectorAll("li a")].map(row => row.id)]);
        expect(groups).toEqual([
            ["Interface", ["workbench-home__button", "workbench-home__theme"]],
            ["Routing", ["workbench-home__router"]],
            ["Events", ["workbench-home__bus"]]
        ]);
    });

    it("says each module is loaded as it lands, one listed later before a slow one listed first", async () => {
        const slow = createTestModule("slow");
        const quick = createTestModule("quick");
        await startSite(slow, quick);

        await quick.land();
        expect(readPage()).toEqual([["slow Loading", "quick Loaded"], "1 of 2 modules loaded"]);

        await slow.land();
        expect(readPage()).toEqual([["slow Loaded", "quick Loaded"], "2 of 2 modules loaded"]);
    });

    it("tells the details of the module whose row is pointed at, and of the site otherwise", async () => {
        const quick = createTestModule("quick", "events");
        await startSite(createTestModule("slow"), quick);
        await quick.land();
        expect(readDetails()).toEqual(["Workbench", "1 of 2 loaded", "All"]);

        // React hears of a pointer entering from the pointerover it bubbles
        const row = document.querySelector("#workbench-home__quick")!;
        act(() => void row.dispatchEvent(new MouseEvent("pointerover", { bubbles: true })));
        expect(readDetails()).toEqual(["quick", "Loaded", "Events"]);

        act(() => void row.dispatchEvent(new MouseEvent("pointerout", { bubbles: true })));
        expect(readDetails()).toEqual(["Workbench", "1 of 2 loaded", "All"]);
    });

    it("says which module didn't load, while the rest load", async () => {
        vi.spyOn(console, "error").mockImplementation(() => undefined);
        const broken = createTestModule("broken");
        const quick = createTestModule("quick");
        await startSite(broken, quick);

        await broken.fail();
        await quick.land();

        expect(readPage()).toEqual([["broken Didn't load", "quick Loaded"], "1 of 2 modules loaded · 1 didn't load"]);
    });
});
