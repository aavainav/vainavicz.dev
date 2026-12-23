import { act, createElement } from "react";
import { afterEach, describe, expect, it, vi, MockInstance } from "vitest";

import { ServicesContext } from "@common/react";
import { createServices, mount } from "@common/testing";

import { Sky } from "../src/components/sky";
import { ISkyService, IThemeService, SkyService, StorageService, ThemeService } from "../src/services";

/** Defines the sky drawn for a test: its drawing, watched rather than done, since jsdom has no canvas to draw on, and the theme it follows. */
interface IDrawnSky {
    /** The sky service's `draw`, watched. */
    readonly draw: MockInstance<(canvas: HTMLCanvasElement) => void>;
    /** The theme the sky follows. */
    readonly themeService: ThemeService;

    /** Takes the sky down. */
    unmount: () => void;
}

/** Draws the sky over a real theme service, and a real sky service whose drawing is watched. */
function drawSky(): IDrawnSky {
    const themeService = new ThemeService(new StorageService());
    const skyService = new SkyService(themeService);
    const draw = vi.spyOn(skyService, "draw").mockImplementation(() => undefined);
    const services = createServices(registration => {
        registration.registerInstance<ISkyService, SkyService>(ISkyService, skyService);
        registration.registerInstance<IThemeService, ThemeService>(IThemeService, themeService);
    });

    const { unmount } = mount(createElement(ServicesContext.Provider, { value: services }, createElement(Sky)));
    return { draw, themeService, unmount };
}

/** Runs a frame's callback at once, so a resize draws as it happens. */
function runFramesAtOnce(): void {
    vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => {
        callback(0);
        return 1;
    });
}

describe("Sky", () => {
    afterEach(() => {
        localStorage.clear();
        delete document.documentElement.dataset.theme;
    });

    it("draws on its canvas once it is drawn", () => {
        const { draw } = drawSky();

        expect(draw).toHaveBeenCalledTimes(1);
        expect(draw).toHaveBeenCalledWith(document.querySelector("#workbench-sky"));
    });

    it("draws again when the theme changes", () => {
        const { draw, themeService } = drawSky();

        act(() => themeService.toggleTheme());

        expect(draw).toHaveBeenCalledTimes(2);
    });

    it("draws again when the window resizes", () => {
        runFramesAtOnce();
        const { draw } = drawSky();

        act(() => window.dispatchEvent(new Event("resize")));

        expect(draw).toHaveBeenCalledTimes(2);
    });

    it("draws nothing more once it is gone", () => {
        runFramesAtOnce();
        const { draw, themeService, unmount } = drawSky();

        unmount();
        themeService.toggleTheme();
        window.dispatchEvent(new Event("resize"));

        expect(draw).toHaveBeenCalledTimes(1);
    });
});
