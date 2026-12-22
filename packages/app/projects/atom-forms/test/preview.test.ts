import { createElement } from "react";
import { afterEach, describe, expect, it } from "vitest";
import { IThemeService, StorageService, ThemeService } from "@app/workbench";
import { CompileService, ICompileService, IRecordService, RecordService } from "@areas/workspace";
import { ServicesContext } from "@common/react";
import { createServices, mount } from "@common/testing";

import Preview from "../src/components/preview";
import { source } from "../src/source";

describe("Preview", () => {
    afterEach(() => {
        localStorage.clear();
        delete document.documentElement.dataset.theme;
    });

    it("frames atom.forms' preview page in the site's theme, running main.tsx as built while it is as written", () => {
        const themeService = new ThemeService(new StorageService());
        themeService.setTheme("dark");
        const services = createServices(registration => {
            registration.registerInstance<ICompileService, CompileService>(ICompileService, new CompileService());
            registration.registerInstance<IRecordService, RecordService>(IRecordService, new RecordService());
            registration.registerInstance<IThemeService, ThemeService>(IThemeService, themeService);
        });

        const { container } = mount(createElement(ServicesContext.Provider, { value: services }, createElement(Preview, { source })));

        const frames = [...container.querySelectorAll<HTMLIFrameElement>(".workspace__frame")];
        expect(frames.map(frame => [frame.getAttribute("src"), frame.title])).toEqual([["/previews/atom-forms/index.html?theme=dark", "atom.forms preview"]]);
    });
});
