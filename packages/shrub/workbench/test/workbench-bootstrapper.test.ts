import { describe, expect, it } from "vitest";
import { waitFor } from "@common/testing";

import { WorkbenchBootstrapper } from "../src";

describe("WorkbenchBootstrapper", () => {
    it("draws the shell while a module is still on its way", async () => {
        document.body.innerHTML = `<div id="root"></div>`;

        // its chunk never lands, so start never resolves, and the shell has to draw without it
        void WorkbenchBootstrapper.start({ bootstrappers: [{ name: "first", load: () => new Promise(() => undefined) }] });
        await waitFor(() => document.querySelector("#workbench") !== null);

        expect(document.querySelector("#workbench-header__brand")?.textContent).toBe("Shrub");
        expect(document.querySelector("#workbench-footer")?.textContent).toContain("@shrub/core by Jeremy Vainavicz");
    });
});
