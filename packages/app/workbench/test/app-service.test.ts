import { describe, expect, it, vi } from "vitest";
import { ModuleStatusService } from "@common/module-loader";

import { AppService } from "../src";

/** Makes the service over a loader's record of the modules given, in order, each with the names of those it needs. */
function createAppService(modules: Readonly<Record<string, ReadonlyArray<string>>> = {}): AppService {
    const moduleStatusService = new ModuleStatusService();
    Object.entries(modules).forEach(([name, dependencies]) => moduleStatusService.setArrived(name, dependencies));
    return new AppService(moduleStatusService);
}

describe("AppService", () => {
    it("holds every app registered, in the order they registered", () => {
        const appService = createAppService();

        appService.registerApp({ id: "first", title: "First" });
        appService.registerApp({ id: "second", title: "Second" });

        expect(appService.apps.value).toEqual([{ id: "first", modules: [], title: "First" }, { id: "second", modules: [], title: "Second" }]);
    });

    it("raises every app as one registers", () => {
        const appService = createAppService();
        appService.registerApp({ id: "first", title: "First" });
        const changed = vi.fn();
        appService.apps.onChanged(changed);

        appService.registerApp({ id: "second", title: "Second" });

        expect(changed.mock.calls).toEqual([[[{ id: "first", modules: [], title: "First" }, { id: "second", modules: [], title: "Second" }]]]);
    });

    it.each([1, 6, 12])("gives an app that needs %i modules all of them, the tones repeating after ten", count => {
        const names = Array.from({ length: count }, (_, index) => `module-${index}`);
        const appService = createAppService({ ...Object.fromEntries(names.map(name => [name, []])), app: names });

        appService.registerApp({ id: "app", title: "App" });

        expect(appService.apps.value[0].modules).toEqual(names.map((name, index) => ({ name, tone: index % 10 })));
    });

    it("gives a module two apps share one tone in both, leaving the apps out of the count as each registers", () => {
        const appService = createAppService({ first: ["shared"], second: ["other", "shared"], other: [], shared: [] });

        appService.registerApp({ id: "first", title: "First" });
        expect(appService.apps.value.map(({ modules }) => modules)).toEqual([[{ name: "shared", tone: 2 }]]);

        appService.registerApp({ id: "second", title: "Second" });
        expect(appService.apps.value.map(({ modules }) => modules)).toEqual([[{ name: "shared", tone: 1 }], [{ name: "other", tone: 0 }, { name: "shared", tone: 1 }]]);
    });

    it("gives an app that another needs a tone after every other module's", () => {
        const appService = createAppService({ first: [], module: [], second: ["first", "module"] });

        appService.registerApp({ id: "first", title: "First" });
        appService.registerApp({ id: "second", title: "Second" });

        expect(appService.apps.value[1].modules).toEqual([{ name: "first", tone: 1 }, { name: "module", tone: 0 }]);
    });

    it("chooses the first app to register, and keeps to it as others do", () => {
        const appService = createAppService();
        expect(appService.chosen.value).toBeUndefined();

        appService.registerApp({ id: "first", title: "First" });
        appService.registerApp({ id: "second", title: "Second" });

        expect(appService.chosen.value).toBe("first");
    });

    it("chooses another app, passing over an id no app has", () => {
        const appService = createAppService();
        appService.registerApp({ id: "first", title: "First" });
        appService.registerApp({ id: "second", title: "Second" });
        const changed = vi.fn();
        appService.chosen.onChanged(changed);

        appService.choose("second");
        appService.choose("missing");

        expect(appService.chosen.value).toBe("second");
        expect(changed.mock.calls).toEqual([["second"]]);
    });
});
