import { afterEach, describe, expect, it } from "vitest";
import { waitFor } from "@common/testing";

import { WorkbenchBootstrapper } from "../src";

import { createTestModule, startSite } from "./start-site";

afterEach(() => {
    window.history.pushState({}, "", "/");
});

describe("the devtools", () => {
    it("open at their own address, in place of the shell, counting every module", async () => {
        window.history.pushState({}, "", "/devtools");
        document.body.innerHTML = `<div id="root"></div>`;
        const quick = createTestModule("quick");
        void WorkbenchBootstrapper.start({ bootstrappers: [quick.bootstrapper] });
        // the page is a chunk of its own, slow to load the first time when other suites are running
        await waitFor(() => document.querySelector("#devtools") !== null, "The devtools never opened.", 4000);
        expect(document.querySelector("#workbench")).toBeNull();
        expect(document.querySelector("#devtools-footer__count")?.textContent).toBe("4 of 5 modules loaded");

        await quick.land();

        expect(document.querySelector("#devtools-footer__count")?.textContent).toBe("5 of 5 modules loaded");
    });

    it("aren't listed among the site's own modules", async () => {
        await startSite(createTestModule("quick"));

        expect(document.querySelector("#workbench-footer__count")?.textContent).toBe("0 of 1 modules loaded");
    });
});
