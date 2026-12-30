import { act, createElement } from "react";
import { describe, expect, it } from "vitest";
import { ModuleStatusService } from "@common/module-loader";
import { ServicesContext } from "@common/react";
import { createServices, mount } from "@common/testing";

import { IAppService, AppService } from "../src";
import { StatusLine } from "../src/components/status-line";

describe("StatusLine", () => {
    it("says the shell is ready, then counts the apps as they register", () => {
        const appService = new AppService(new ModuleStatusService());
        const services = createServices(registration => registration.registerInstance(IAppService, appService));
        const { container } = mount(createElement(ServicesContext.Provider, { value: services }, createElement(StatusLine)));
        const status = container.querySelector("[role=status]");
        expect(status?.textContent).toBe("Shell ready.");

        act(() => appService.registerApp({ id: "first", title: "First" }));
        expect(status?.textContent).toBe("Shell ready. 1 app loaded.");

        act(() => appService.registerApp({ id: "second", title: "Second" }));
        expect(status?.textContent).toBe("Shell ready. 2 apps loaded.");
    });
});
