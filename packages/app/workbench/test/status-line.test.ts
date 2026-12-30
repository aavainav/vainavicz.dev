import { act, createElement } from "react";
import { describe, expect, it, vi } from "vitest";
import { ModuleStatusService } from "@common/module-loader";
import { ServicesContext } from "@common/react";
import { createServices, mount, IMounted } from "@common/testing";

import { IAppService, AppService } from "../src";
import { StatusLine } from "../src/components/status-line";
import { drawings } from "../src/drawings/list";
import { IDrawingLoaderService, DrawingLoaderService } from "../src/services/drawing-loader";

/** Draws the status line on the services given. */
function mountStatusLine(appService: AppService, drawingLoaderService: DrawingLoaderService): IMounted {
    const services = createServices(registration => {
        registration.registerInstance(IAppService, appService);
        registration.registerInstance(IDrawingLoaderService, drawingLoaderService);
    });
    return mount(createElement(ServicesContext.Provider, { value: services }, createElement(StatusLine)));
}

describe("StatusLine", () => {
    it("says the shell is ready, then counts the apps as they register", () => {
        const appService = new AppService(new ModuleStatusService());
        const { container } = mountStatusLine(appService, new DrawingLoaderService());
        const status = container.querySelector("[role=status]");
        expect(status?.textContent).toBe("Shell ready.");

        act(() => appService.registerApp({ id: "first", title: "First" }));
        expect(status?.textContent).toBe("Shell ready. 1 app loaded.");

        act(() => appService.registerApp({ id: "second", title: "Second" }));
        expect(status?.textContent).toBe("Shell ready. 2 apps loaded.");
    });

    it("says that the drawing didn't load, and still does as an app registers", async () => {
        vi.spyOn(console, "error").mockImplementation(() => undefined);
        drawings.forEach(drawing => vi.spyOn(drawing, "load").mockRejectedValue(new Error("offline")));
        const appService = new AppService(new ModuleStatusService());
        const drawingLoaderService = new DrawingLoaderService();
        const { container } = mountStatusLine(appService, drawingLoaderService);

        await act(() => drawingLoaderService.load());
        act(() => appService.registerApp({ id: "first", title: "First" }));

        expect(container.querySelector("[role=status]")?.textContent).toBe("The drawing didn’t load. Reload the page to try again.");
    });
});
