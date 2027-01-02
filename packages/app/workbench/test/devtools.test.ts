import { act } from "react";
import { IModule } from "@shrub/core";
import { afterEach, describe, expect, it, vi } from "vitest";
import { DevtoolsModule } from "@app/devtools";
import { waitFor } from "@common/testing";

import { WorkbenchBootstrapper } from "../src";

describe("the devtools", () => {
    afterEach(() => window.history.replaceState(undefined, "", "/"));

    it("open at their own address, in the shell, counting the modules as they load", async () => {
        const { promise, resolve } = Promise.withResolvers<IModule>();
        window.history.replaceState(undefined, "", "/devtools");
        document.body.innerHTML = `<div id="root"></div>`;
        void WorkbenchBootstrapper.start({ bootstrappers: [{ name: "late", load: () => promise }] });
        // the page is a chunk of its own, slow to load the first time when other suites are running
        await waitFor(() => document.querySelector("#devtools") !== null, "The devtools never opened.", 4000);
        expect(document.querySelector("#workbench-main > #devtools")).not.toBeNull();
        expect(document.querySelector("#workbench-headline")).toBeNull();
        expect(document.querySelector("#workbench-links__devtools")?.getAttribute("aria-current")).toBe("page");
        expect(document.querySelector("#devtools-list__summary")?.textContent).toBe("4 of 5 modules loaded. 1 module still to come.");

        await act(async () => resolve({ name: "late" }));

        expect(document.querySelector("#devtools-list__summary")?.textContent).toMatch(/^All 5 modules loaded/);
    });

    it("leave the shell working when they fail to configure", async () => {
        vi.spyOn(console, "error").mockImplementation(() => undefined);
        vi.spyOn(DevtoolsModule.prototype, "configure").mockImplementation(() => { throw new Error("no devtools"); });
        document.body.innerHTML = `<div id="root"></div>`;

        void WorkbenchBootstrapper.start({ bootstrappers: [] });

        await waitFor(() => document.querySelector("#workbench-headline") !== null);
        expect(document.querySelector("#workbench-links__devtools")?.hasAttribute("aria-current")).toBe(false);
    });
});
