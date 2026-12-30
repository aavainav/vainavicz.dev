import { act, createElement } from "react";
import { describe, expect, it, vi } from "vitest";
import { ModuleStatusService } from "@common/module-loader";
import { ServicesContext } from "@common/react";
import { createServices, mount, IMounted } from "@common/testing";

import { IAppService, AppService } from "../src";
import { StatusLine } from "../src/components/status-line";
import { IDrawingPickerService, DrawingPickerService } from "../src/services/drawing-picker";

/** Draws the status line on the services given. */
function mountStatusLine(appService: AppService, drawingPickerService: DrawingPickerService): IMounted {
    const services = createServices(registration => {
        registration.registerInstance(IAppService, appService);
        registration.registerInstance(IDrawingPickerService, drawingPickerService);
    });
    return mount(createElement(ServicesContext.Provider, { value: services }, createElement(StatusLine)));
}

describe("StatusLine", () => {
    it("says the shell is ready, then counts the apps as they register", () => {
        const appService = new AppService(new ModuleStatusService());
        const { container } = mountStatusLine(appService, new DrawingPickerService());
        const status = container.querySelector("[role=status]");
        expect(status?.textContent).toBe("Shell ready.");

        act(() => appService.registerApp({ id: "first", title: "First" }));
        expect(status?.textContent).toBe("Shell ready. 1 app loaded.");

        act(() => appService.registerApp({ id: "second", title: "Second" }));
        expect(status?.textContent).toBe("Shell ready. 2 apps loaded.");
    });

    it("says that the drawing didn't load, and still does as an app registers", async () => {
        vi.spyOn(console, "error").mockImplementation(() => undefined);
        const appService = new AppService(new ModuleStatusService());
        const drawingPickerService = new DrawingPickerService();
        drawingPickerService.registerDrawing({ id: "atom", name: "Atom", theme: "Science", load: () => Promise.reject(new Error("offline")) });
        const { container } = mountStatusLine(appService, drawingPickerService);

        await act(() => drawingPickerService.pick());
        act(() => appService.registerApp({ id: "first", title: "First" }));

        expect(container.querySelector("[role=status]")?.textContent).toBe("The drawing didn’t load. Reload the page to try again.");
    });
});
