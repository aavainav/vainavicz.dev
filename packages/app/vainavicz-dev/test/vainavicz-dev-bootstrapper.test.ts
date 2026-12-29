import { act } from "react";
import { describe, expect, it } from "vitest";
import { IAppService, WorkbenchModule } from "@app/workbench";
import { ModuleLoader } from "@common/module-loader";

import { VainaviczDevBootstrapper } from "../src";

describe("VainaviczDevBootstrapper", () => {
    it("loads vainavicz.dev into the workbench as an app", async () => {
        document.body.innerHTML = `<div id="root"></div>`;

        const services = await act(() => new ModuleLoader().load({ bootstrappers: [VainaviczDevBootstrapper], modules: [WorkbenchModule] }));

        expect(services.get<IAppService>(IAppService).apps.value).toEqual([{ id: "vainavicz-dev", title: "vainavicz.dev" }]);
    });
});
