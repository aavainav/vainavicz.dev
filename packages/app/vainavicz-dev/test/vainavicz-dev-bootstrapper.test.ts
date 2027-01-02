import { act } from "react";
import { describe, expect, it } from "vitest";
import { IAppService, WorkbenchModule } from "@app/workbench";
import { ModuleLoader } from "@common/module-loader";

import { VainaviczDevBootstrapper } from "../src";
import { VainaviczDevPage } from "../src/components/vainavicz-dev-page";

describe("VainaviczDevBootstrapper", () => {
    it("loads vainavicz.dev into the workbench as an app, with every module it needs", async () => {
        document.body.innerHTML = `<div id="root"></div>`;

        const services = await act(() => new ModuleLoader().load({ bootstrappers: [VainaviczDevBootstrapper], modules: [WorkbenchModule] }));

        expect(services.get<IAppService>(IAppService).apps.value).toEqual([{
            id: "vainavicz-dev",
            modules: [{ name: "workbench", tone: 2 }, { name: "react", tone: 0 }, { name: "react-router", tone: 1 }],
            page: VainaviczDevPage,
            title: "vainavicz.dev"
        }]);
    });
});
