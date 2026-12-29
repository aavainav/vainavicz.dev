import { act, createElement } from "react";
import { describe, expect, it } from "vitest";
import { ModuleStatusService } from "@common/module-loader";
import { ServicesContext } from "@common/react";
import { createServices, mount } from "@common/testing";

import { IAppService, AppService } from "../src";
import { AppList } from "../src/components/app-list";

/** Draws the list on the service given, and answers a function reading the names it shows. */
function mountList(appService: AppService): () => (string | null)[] {
    const services = createServices(registration => registration.registerInstance(IAppService, appService));
    const { container } = mount(createElement(ServicesContext.Provider, { value: services }, createElement(AppList)));
    return () => [...container.querySelectorAll("li")].map(element => element.textContent);
}

describe("AppList", () => {
    it("shows the name of every app registered, in order", () => {
        const appService = new AppService(new ModuleStatusService());
        appService.registerApp({ id: "first", title: "First" });
        appService.registerApp({ id: "second", title: "Second" });

        expect(mountList(appService)()).toEqual(["First", "Second"]);
    });

    it("adds an app that registers once the list is drawn", async () => {
        const appService = new AppService(new ModuleStatusService());
        const getNames = mountList(appService);
        expect(getNames()).toEqual([]);

        await act(async () => appService.registerApp({ id: "late", title: "Late" }));

        expect(getNames()).toEqual(["Late"]);
    });
});
