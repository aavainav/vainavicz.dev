import { act, createElement } from "react";
import { describe, expect, it } from "vitest";
import { ModuleStatusService } from "@common/module-loader";
import { ServicesContext } from "@common/react";
import { createServices, mount } from "@common/testing";

import { IAppService, AppService } from "../src";
import { ModuleKey } from "../src/components/module-key";

/** Makes the service over a loader's record of two modules, and of two apps that need them, neither registered yet. */
function createAppService(): AppService {
    const moduleStatusService = new ModuleStatusService();
    moduleStatusService.setArrived("react", []);
    moduleStatusService.setArrived("workbench", ["react"]);
    moduleStatusService.setArrived("first", ["workbench"]);
    moduleStatusService.setArrived("second", ["react"]);
    return new AppService(moduleStatusService);
}

/** Draws the key on the service given, and answers a function finding each module's name and its dot's classes. */
function mountKey(appService: AppService): () => (string | null | undefined)[][] {
    const services = createServices(registration => registration.registerInstance(IAppService, appService));
    const { container } = mount(createElement(ServicesContext.Provider, { value: services }, createElement(ModuleKey)));
    return () => [...container.querySelectorAll("li")].map(module => [module.textContent, module.querySelector(".module-dot")?.className]);
}

describe("ModuleKey", () => {
    it("names every module the chosen app needs, beside its dot, the nearest first", () => {
        const appService = createAppService();
        appService.registerApp({ id: "first", title: "First" });

        expect(mountKey(appService)()).toEqual([["workbench", "module-dot module-dot--1"], ["react", "module-dot module-dot--0"]]);
    });

    it("names another app's modules once it is chosen", () => {
        const appService = createAppService();
        appService.registerApp({ id: "first", title: "First" });
        appService.registerApp({ id: "second", title: "Second" });
        const getModules = mountKey(appService);

        act(() => appService.choose("second"));

        expect(getModules()).toEqual([["react", "module-dot module-dot--0"]]);
    });

    it("is empty with no app, then names the modules of the first to register", () => {
        const appService = createAppService();
        const getModules = mountKey(appService);
        expect(getModules()).toEqual([]);

        act(() => appService.registerApp({ id: "second", title: "Second" }));

        expect(getModules()).toEqual([["react", "module-dot module-dot--0"]]);
    });
});
