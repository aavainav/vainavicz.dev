import { createElement } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { IThemeService, StorageService, Theme, ThemeService } from "@app/workbench";
import { ServicesContext } from "@common/react";
import { createServices, mount } from "@common/testing";

import Preview from "../src/components/preview";

/** What a test reaches once the preview is drawn. */
interface IDrawnPreview {
    /** The frame atom.forms' preview page loads in. */
    readonly frame: HTMLIFrameElement;
    /** The site's theme, which the frame follows. */
    readonly themeService: IThemeService;
}

/** Draws the preview over a real theme service, in the theme given. */
function drawPreview(theme: Theme): IDrawnPreview {
    const themeService = new ThemeService(new StorageService());
    themeService.setTheme(theme);

    const services = createServices(registration => registration.registerInstance<IThemeService, ThemeService>(IThemeService, themeService));
    mount(createElement(ServicesContext.Provider, { value: services }, createElement(Preview)));

    return { frame: document.querySelector<HTMLIFrameElement>("#atom-forms-preview")!, themeService };
}

/** Sends the site a message, as a page would. */
function send(data: unknown, source: MessageEventSource | null): void {
    window.dispatchEvent(new MessageEvent("message", { data, source }));
}

describe("Preview", () => {
    afterEach(() => {
        localStorage.clear();
        delete document.documentElement.dataset.theme;
    });

    it("opens the preview page in the site's theme", () => {
        const { frame } = drawPreview("dark");

        expect(frame.getAttribute("src")).toBe("/previews/atom-forms/index.html?theme=dark");
        expect(frame.title).toBe("atom.forms preview");
    });

    it("sends the page each theme the site changes to, without loading it again", () => {
        const { frame, themeService } = drawPreview("light");
        const post = vi.spyOn(frame.contentWindow!, "postMessage");

        themeService.toggleTheme();

        expect(post).toHaveBeenCalledWith({ theme: "dark", type: "theme" }, window.location.origin);
        expect(frame.getAttribute("src")).toBe("/previews/atom-forms/index.html?theme=light");
    });

    it("answers the page's ready message with the site's theme", () => {
        const { frame } = drawPreview("dark");
        const post = vi.spyOn(frame.contentWindow!, "postMessage");

        send({ type: "ready" }, frame.contentWindow);

        expect(post).toHaveBeenCalledWith({ theme: "dark", type: "theme" }, window.location.origin);
    });

    it("passes over a ready message from another page, and a message from the page that isn't one", () => {
        const { frame } = drawPreview("dark");
        const post = vi.spyOn(frame.contentWindow!, "postMessage");

        send({ type: "ready" }, window);
        send("ready", frame.contentWindow);

        expect(post).not.toHaveBeenCalled();
    });
});
