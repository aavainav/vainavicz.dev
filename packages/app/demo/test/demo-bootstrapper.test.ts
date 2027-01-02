import { act } from "react";
import { describe, expect, it } from "vitest";
import { IAppService, WorkbenchModule } from "@app/workbench";
import { IModuleStatusService, ModuleLoader } from "@common/module-loader";

import { DemoBootstrapper } from "../src";
import { DemoPage } from "../src/components/demo-page";

describe("DemoBootstrapper", () => {
    it("loads the demo app into the workbench, with its sample modules and every other module it needs", async () => {
        document.body.innerHTML = `<div id="root"></div>`;

        const services = await act(() => new ModuleLoader().load({ bootstrappers: [DemoBootstrapper], modules: [WorkbenchModule] }));

        expect(services.get<IAppService>(IAppService).apps.value).toEqual([{
            id: "demo",
            modules: [
                { name: "notes", tone: 3 },
                { name: "calendar", tone: 4 },
                { name: "reminders", tone: 5 },
                { name: "workbench", tone: 2 },
                { name: "react", tone: 0 },
                { name: "react-router", tone: 1 }
            ],
            page: DemoPage,
            title: "Demo app"
        }]);
        expect(services.get<IModuleStatusService>(IModuleStatusService).getModuleDependencies("reminders")).toEqual(["calendar"]);
    });
});
