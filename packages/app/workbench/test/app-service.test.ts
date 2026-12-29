import { describe, expect, it, vi } from "vitest";

import { AppService } from "../src";

describe("AppService", () => {
    it("holds every app registered, in the order they registered", () => {
        const appService = new AppService();

        appService.registerApp({ id: "first", title: "First" });
        appService.registerApp({ id: "second", title: "Second" });

        expect(appService.getApps()).toEqual([{ id: "first", title: "First" }, { id: "second", title: "Second" }]);
    });

    it("raises every app as one registers", () => {
        const appService = new AppService();
        appService.registerApp({ id: "first", title: "First" });
        const changed = vi.fn();
        appService.onChanged(changed);

        appService.registerApp({ id: "second", title: "Second" });

        expect(changed.mock.calls).toEqual([[[{ id: "first", title: "First" }, { id: "second", title: "Second" }]]]);
    });
});
