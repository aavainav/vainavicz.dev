import { afterEach, describe, expect, it, vi } from "vitest";
import { fakeMediaQueryList } from "@common/testing";
import * as zod from "zod";

import { StorageService, ThemeService } from "../src/services";

describe("ThemeService", () => {
    afterEach(() => {
        localStorage.clear();
        delete document.documentElement.dataset.theme;
    });

    it("starts in the theme the visitor chose last time", () => {
        const storageService = new StorageService();
        storageService.set("local", "theme", "dark");

        expect(new ThemeService(storageService).theme).toBe("dark");
    });

    it("passes over a stored value that isn't a theme", () => {
        const storageService = new StorageService();
        storageService.set("local", "theme", "sepia");

        expect(new ThemeService(storageService).theme).toBe("light");
    });

    it("starts in the system's theme when the visitor has not chosen", () => {
        vi.stubGlobal("matchMedia", (query: string) => fakeMediaQueryList(query, query === "(prefers-color-scheme: dark)"));

        expect(new ThemeService(new StorageService()).theme).toBe("dark");
    });

    it("draws the page in its theme as it starts", () => {
        new ThemeService(new StorageService());

        expect(document.documentElement.dataset.theme).toBe("light");
    });

    it("switches theme: draws it, remembers it and raises the change", () => {
        const storageService = new StorageService();
        const themeService = new ThemeService(storageService);
        const changed = vi.fn();
        themeService.onChanged(changed);

        themeService.toggleTheme();

        expect(themeService.theme).toBe("dark");
        expect(document.documentElement.dataset.theme).toBe("dark");
        expect(storageService.get("local", "theme", zod.string())).toBe("dark");
        expect(changed).toHaveBeenCalledWith("dark");
    });
});
