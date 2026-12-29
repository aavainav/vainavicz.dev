import { act } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { NavigationService } from "../src/services/navigation";

import { createTestModule, startSite } from "./start-site";

/** Clicks a link, or a button, as a visitor would. */
function click(selector: string): void {
    act(() => document.querySelector<HTMLElement>(selector)!.click());
}

/** What the page open says: its title, then where its module is. */
function readPage(): (string | null)[] {
    return [...document.querySelectorAll("#workbench-main h1, #workbench-module__status")].map(element => element.textContent);
}

describe("ModulePage", () => {
    afterEach(() => history.replaceState(null, "", "/"));

    it("opens from a module's row, and closes by the way back", async () => {
        await startSite(createTestModule("quick"), createTestModule("slow"));

        click("#workbench-home__slow");
        expect(location.pathname).toBe("/module/slow");
        expect(readPage()).toEqual(["slow", "Loading"]);

        click("#workbench-module__back");
        expect(location.pathname).toBe("/");
        expect(readPage()).toEqual(["Modules for Shrub Core"]);
    });

    it("opens at its address before its module has arrived, and says so as it loads", async () => {
        history.replaceState(null, "", "/module/slow");
        const slow = createTestModule("slow");
        await startSite(slow);
        expect(readPage()).toEqual(["slow", "Loading"]);

        await slow.land();

        expect(readPage()).toEqual(["slow", "Loaded"]);
    });

    it("shows a skeleton while its module loads, then what the module is for", async () => {
        history.replaceState(null, "", "/module/slow");
        const slow = createTestModule("slow");
        await startSite(slow);
        expect(document.querySelector(".module-skeleton")).not.toBeNull();
        expect(document.querySelector("#workbench-module__description")).toBeNull();

        await slow.land();

        expect(document.querySelector(".module-skeleton")).toBeNull();
        expect(document.querySelector("#workbench-module__description")!.textContent).toBe("What slow is for.");
    });

    it("starts a demo afresh on each module's page", async () => {
        const quick = createTestModule("quick");
        const slow = createTestModule("slow");
        await startSite(quick, slow);
        await quick.land();
        await slow.land();

        click("#workbench-shrub__quick");
        click("#workbench-module__demo button");
        expect(document.querySelector("#workbench-module__demo")!.textContent).toBe("1");

        click("#workbench-shrub__slow");
        expect(document.querySelector("#workbench-module__demo")!.textContent).toBe("0");
    });

    it("says its module didn't load, with no skeleton left", async () => {
        vi.spyOn(console, "error").mockImplementation(() => undefined);
        history.replaceState(null, "", "/module/broken");
        const broken = createTestModule("broken");
        await startSite(broken);

        await broken.fail();

        expect(readPage()).toEqual(["broken", "Didn't load"]);
        expect(document.querySelector(".module-skeleton")).toBeNull();
    });

    it("tries a module that didn't load again by loading the site again, and offers it for no other", async () => {
        vi.spyOn(console, "error").mockImplementation(() => undefined);
        const reload = vi.spyOn(NavigationService.prototype, "reload").mockImplementation(() => undefined);
        const broken = createTestModule("broken");
        const quick = createTestModule("quick");
        await startSite(broken, quick);
        await broken.fail();
        await quick.land();

        click("#workbench-shrub__quick");
        expect(document.querySelector("#workbench-module__retry")).toBeNull();

        click("#workbench-shrub__broken");
        expect(document.querySelector("#workbench-module__failure")!.textContent).toContain("This module didn't load.");
        click("#workbench-module__retry");
        expect(reload).toHaveBeenCalledOnce();
        expect(location.pathname).toBe("/module/broken");
    });

    it("keeps its module's details under the shrub, and marks its star as the page open, until it closes", async () => {
        await startSite(createTestModule("quick"), createTestModule("slow"));
        const readName = (): string | null => document.querySelector("#workbench-details__name")!.textContent;

        click("#workbench-shrub__quick");
        expect(readName()).toBe("quick");
        expect([...document.querySelectorAll("#workbench-shrub [aria-current=page]")].map(link => link.id)).toEqual(["workbench-shrub__quick"]);

        click("#workbench-header__brand");
        expect(readName()).toBe("Workbench");
        expect(document.querySelector("#workbench-shrub [aria-current=page]")).toBeNull();
    });

    it("takes the focus to its title when a link opens it, and not when the site opens there", async () => {
        history.replaceState(null, "", "/module/quick");
        await startSite(createTestModule("quick"), createTestModule("slow"));
        expect(document.activeElement).toBe(document.body);

        click("#workbench-shrub__slow");

        expect(document.activeElement).toBe(document.querySelector("#workbench-module__name"));
        expect(document.activeElement!.textContent).toBe("slow");
    });

    it("says there is nothing at the address of a module the site doesn't have, or at any other", async () => {
        history.replaceState(null, "", "/module/missing");
        await startSite(createTestModule("quick"));
        expect(document.querySelector("#workbench-not-found")!.textContent).toContain("There is no page at /module/missing.");

        click("#workbench-not-found__home");
        expect(readPage()).toEqual(["Modules for Shrub Core"]);

        history.replaceState(null, "", "/elsewhere/entirely");
        await startSite(createTestModule("quick"));
        expect(document.querySelector("#workbench-not-found")!.textContent).toContain("There is no page at /elsewhere/entirely.");
    });
});
