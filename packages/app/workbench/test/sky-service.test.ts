import { afterEach, describe, expect, it, vi } from "vitest";

import { SkyService, StorageService, ThemeService } from "../src/services";

describe("SkyService", () => {
    afterEach(() => {
        localStorage.clear();
        delete document.documentElement.dataset.theme;
    });

    it("sizes the canvas to the box it fills, at the screen's pixel ratio", () => {
        const themeService = new ThemeService(new StorageService());
        themeService.setTheme("dark");
        vi.stubGlobal("devicePixelRatio", 2);
        const canvas = document.createElement("canvas");
        vi.spyOn(canvas, "clientWidth", "get").mockReturnValue(800);
        vi.spyOn(canvas, "clientHeight", "get").mockReturnValue(600);
        vi.spyOn(canvas, "getContext").mockReturnValue(null);

        new SkyService(themeService).draw(canvas);

        expect([canvas.width, canvas.height]).toEqual([1600, 1200]);
    });

    it("leaves the canvas clear in light", () => {
        const canvas = document.createElement("canvas");
        const getContext = vi.spyOn(canvas, "getContext");

        new SkyService(new ThemeService(new StorageService())).draw(canvas);

        expect(getContext).not.toHaveBeenCalled();
    });
});
