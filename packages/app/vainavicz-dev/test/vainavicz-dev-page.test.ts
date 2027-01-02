import { act } from "react";
import { afterEach, describe, expect, it } from "vitest";
import { WorkbenchModule } from "@app/workbench";
import { ModuleLoader } from "@common/module-loader";

import { VainaviczDevBootstrapper } from "../src";
import { sample } from "../src/sample";

describe("VainaviczDevPage", () => {
    afterEach(() => window.history.replaceState(undefined, "", "/"));

    it("opens at the app's address, with the app's own modules and sample", async () => {
        window.history.replaceState(undefined, "", "/app/vainavicz-dev");
        document.body.innerHTML = `<div id="root"></div>`;

        await act(() => new ModuleLoader().load({ bootstrappers: [VainaviczDevBootstrapper], modules: [WorkbenchModule] }));

        expect([...document.querySelectorAll("#workbench-app__modules li")].map(module => module.textContent)).toEqual(["workbench", "react", "react-router"]);
        expect(document.querySelector("#workbench-app__sample code")?.textContent).toBe(sample);
    });
});
