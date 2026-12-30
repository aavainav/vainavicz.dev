import { act } from "react";
import { IModule } from "@shrub/core";
import { afterEach, describe, expect, it } from "vitest";
import { waitFor } from "@common/testing";

import { WorkbenchBootstrapper } from "../src";

describe("the devtools", () => {
    afterEach(() => window.history.replaceState(undefined, "", "/"));

    it("open at their own address, in place of the shell, counting the modules as they load", async () => {
        const { promise, resolve } = Promise.withResolvers<IModule>();
        window.history.replaceState(undefined, "", "/devtools");
        document.body.innerHTML = `<div id="root"></div>`;
        void WorkbenchBootstrapper.start({ bootstrappers: [{ name: "late", load: () => promise }] });
        // the page is a chunk of its own, slow to load the first time when other suites are running
        await waitFor(() => document.querySelector("#devtools") !== null, "The devtools never opened.", 4000);
        expect(document.querySelector("#workbench")).toBeNull();
        expect(document.querySelector("#devtools-footer__count")?.textContent).toBe("4 of 5 modules loaded");

        await act(async () => resolve({ name: "late" }));

        expect(document.querySelector("#devtools-footer__count")?.textContent).toBe("5 of 5 modules loaded");
    });
});
