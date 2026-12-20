import { afterEach, describe, expect, it, vi } from "vitest";
import { fakeMediaQueryList } from "@common/testing";

import { ThemeService } from "../src/services";

describe("ThemeService", () => {
    afterEach(() => {
        localStorage.clear();
        delete document.documentElement.dataset.theme;
    });

    it("starts in the theme the visitor chose last time", () => {
        localStorage.setItem("theme", "dark");

        expect(new ThemeService().theme).toBe("dark");
    });

    it("starts in the system's theme when the visitor has not chosen", () => {
        vi.stubGlobal("matchMedia", (query: string) => fakeMediaQueryList(query, query === "(prefers-color-scheme: dark)"));

        expect(new ThemeService().theme).toBe("dark");
    });

    it("draws the page in its theme as it starts", () => {
        new ThemeService();

        expect(document.documentElement.dataset.theme).toBe("light");
    });

    it("switches theme: draws it, remembers it and raises the change", () => {
        const themeService = new ThemeService();
        const changed = vi.fn();
        themeService.onChanged(changed);

        themeService.toggleTheme();

        expect(themeService.theme).toBe("dark");
        expect(document.documentElement.dataset.theme).toBe("dark");
        expect(localStorage.getItem("theme")).toBe("dark");
        expect(changed).toHaveBeenCalledWith("dark");
    });
});
