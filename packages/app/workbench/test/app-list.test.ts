import { act, createElement } from "react";
import { describe, expect, it } from "vitest";
import { ModuleStatusService } from "@common/module-loader";
import { ServicesContext } from "@common/react";
import { createServices, mount } from "@common/testing";

import { IAppService, AppService } from "../src";
import { AppList } from "../src/components/app-list";

/** Makes the service over a loader's record of two modules, and of two apps that need them, both registered. */
function createAppService(): AppService {
    const moduleStatusService = new ModuleStatusService();
    moduleStatusService.setArrived("react", []);
    moduleStatusService.setArrived("workbench", ["react"]);
    moduleStatusService.setArrived("first", ["workbench"]);
    moduleStatusService.setArrived("second", ["react"]);

    const appService = new AppService(moduleStatusService);
    appService.registerApp({ id: "first", title: "First" });
    appService.registerApp({ id: "second", title: "Second" });
    return appService;
}

/** Draws the list on the service given, and answers a function finding the apps' buttons. */
function mountList(appService: AppService): () => HTMLButtonElement[] {
    const services = createServices(registration => registration.registerInstance(IAppService, appService));
    const { container } = mount(createElement(ServicesContext.Provider, { value: services }, createElement(AppList)));
    return () => [...container.querySelectorAll("button")];
}

/** The titles of the apps shown as chosen. */
function toChosen(buttons: HTMLButtonElement[]): (string | null)[] {
    return buttons.filter(button => button.getAttribute("aria-pressed") === "true").map(button => button.textContent);
}

describe("AppList", () => {
    it("shows the name of every app registered, in order", () => {
        const getButtons = mountList(createAppService());

        expect(getButtons().map(button => button.textContent)).toEqual(["First", "Second"]);
    });

    it("shows a dot in its colour for every module an app needs, the nearest first", () => {
        const getButtons = mountList(createAppService());

        const dots = getButtons().map(button => [...button.querySelectorAll(".module-dot")].map(dot => dot.className));
        expect(dots).toEqual([["module-dot module-dot--1", "module-dot module-dot--0"], ["module-dot module-dot--0"]]);
    });

    it("names the modules once for all of an app's dots", () => {
        const getButtons = mountList(createAppService());

        const names = getButtons().map(button => [...button.querySelectorAll("[role=img]")].map(dots => dots.getAttribute("aria-label")));
        expect(names).toEqual([["Modules: workbench, react"], ["Modules: react"]]);
    });

    it("shows no dots for an app that needs no modules", () => {
        const appService = new AppService(new ModuleStatusService());
        appService.registerApp({ id: "alone", title: "Alone" });

        expect(mountList(appService)()[0].querySelector("[role=img]")).toBeNull();
    });

    it("shows the first app as chosen, then the one clicked", () => {
        const appService = createAppService();
        const getButtons = mountList(appService);
        expect(toChosen(getButtons())).toEqual(["First"]);

        act(() => getButtons()[1].click());

        expect(appService.chosen.value).toBe("second");
        expect(toChosen(getButtons())).toEqual(["Second"]);
        expect(getButtons().map(button => button.classList.contains("app-list__app--chosen"))).toEqual([false, true]);
    });

    it("adds an app that registers once the list is drawn", async () => {
        const appService = new AppService(new ModuleStatusService());
        const getButtons = mountList(appService);
        expect(getButtons()).toEqual([]);

        await act(async () => appService.registerApp({ id: "late", title: "Late" }));

        expect(toChosen(getButtons())).toEqual(["Late"]);
    });
});
