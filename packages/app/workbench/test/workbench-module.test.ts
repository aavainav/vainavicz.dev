import { act } from "react";
import { describe, expect, it } from "vitest";
import { IModule } from "@shrub/core";
import { ModuleLoader } from "@common/module-loader";

import { IAppService, IWorkbenchConfiguration, WorkbenchModule } from "../src";

describe("WorkbenchModule", () => {
    it("holds the app a module registers through its configuration", async () => {
        document.body.innerHTML = `<div id="root"></div>`;
        const module: IModule = {
            name: "first",
            configure: ({ config }) => config.get<IWorkbenchConfiguration>(IWorkbenchConfiguration).registerApp({ id: "first", title: "First" })
        };

        const services = await act(() => new ModuleLoader().load({ bootstrappers: [], modules: [WorkbenchModule, module] }));

        expect(services.get<IAppService>(IAppService).apps.value).toEqual([{ id: "first", modules: [], title: "First" }]);
    });
});
