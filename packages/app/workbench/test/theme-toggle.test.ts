import { act, createElement } from "react";
import { afterEach, describe, expect, it } from "vitest";

import { ServicesContext } from "@common/react";
import { createServices, mount } from "@common/testing";

import { ThemeToggle } from "../src/components/theme-toggle";
import { IThemeService, StorageService, ThemeService } from "../src/services";
import { ChangeFirst } from "./change-first";

describe("ThemeToggle", () => {
    afterEach(() => {
        localStorage.clear();
        delete document.documentElement.dataset.theme;
    });

    it("switches the theme, and then offers the other one", () => {
        const services = createServices(registration => registration.registerInstance<IThemeService, ThemeService>(IThemeService, new ThemeService(new StorageService())));
        const { container } = mount(createElement(ServicesContext.Provider, { value: services }, createElement(ThemeToggle)));
        const button = container.querySelector("button")!;
        expect(button.getAttribute("aria-label")).toBe("Switch to the dark theme");

        act(() => button.click());

        expect(button.getAttribute("aria-label")).toBe("Switch to the light theme");
        expect(document.documentElement.dataset.theme).toBe("dark");
    });

    it("shows a theme switched after its first draw, before it listened", () => {
        const themeService = new ThemeService(new StorageService());
        const services = createServices(registration => registration.registerInstance<IThemeService, ThemeService>(IThemeService, themeService));

        const { container } = mount(createElement(ServicesContext.Provider, { value: services }, createElement(ChangeFirst, { change: () => themeService.toggleTheme() }), createElement(ThemeToggle)));

        expect(container.querySelector("button")?.getAttribute("aria-label")).toBe("Switch to the light theme");
    });
});
