import { ModuleLoader } from "@shrub/core";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ControlPanelModule } from "../src/module";
import { IControlPanelService, ControlPanelService } from "../src/services";

/** Keeps the modules given switched off, as an earlier page's publish would have. */
function keepOff(...names: string[]): void {
    localStorage.setItem("control-panel", JSON.stringify(names));
}

describe("ControlPanelService", () => {
    afterEach(() => localStorage.clear());

    it("has every module on while nothing is kept", () => {
        const controlPanel = new ControlPanelService();

        expect(controlPanel.off).toEqual([]);
        expect(controlPanel.ifOn("project-atom-forms", "import")).toBe("import");
    });

    it("answers nothing for a module switched off, and the import for one on", () => {
        keepOff("project-atom-forms");
        const controlPanel = new ControlPanelService();

        expect(controlPanel.off).toEqual(["project-atom-forms"]);
        expect(controlPanel.ifOn("project-atom-forms", "import")).toBeUndefined();
        expect(controlPanel.ifOn("project-shrub-core", "import")).toBe("import");
    });

    it("lists each module asked once, in the order asked, on or off", () => {
        keepOff("project-shrub-core");
        const controlPanel = new ControlPanelService();

        controlPanel.ifOn("project-atom-forms", "import");
        controlPanel.ifOn("project-shrub-core", "import");
        controlPanel.ifOn("project-atom-forms", "import");

        expect(controlPanel.names).toEqual(["project-atom-forms", "project-shrub-core"]);
    });

    it("keeps what is published for the next page load, leaving this one as it loaded", () => {
        const controlPanel = new ControlPanelService();

        controlPanel.publish(["project-atom-workbench"]);

        expect(controlPanel.off).toEqual([]);
        expect(new ControlPanelService().off).toEqual(["project-atom-workbench"]);
    });

    it("keeps nothing when nothing is switched off", () => {
        keepOff("project-atom-workbench");

        new ControlPanelService().publish([]);

        expect(localStorage.getItem("control-panel")).toBeNull();
    });

    it("passes over a kept value that isn't a list of names, or isn't JSON", () => {
        localStorage.setItem("control-panel", JSON.stringify({ off: "everything" }));
        expect(new ControlPanelService().off).toEqual([]);

        localStorage.setItem("control-panel", "[");
        expect(new ControlPanelService().off).toEqual([]);
    });

    it("has everything on, and publishes without throwing, when storage is switched off", () => {
        vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => { throw new Error("The operation is insecure."); });
        vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw new Error("The operation is insecure."); });
        const controlPanel = new ControlPanelService();

        expect(controlPanel.off).toEqual([]);
        expect(() => controlPanel.publish(["project-atom-forms"])).not.toThrow();
    });
});

describe("ControlPanelModule", () => {
    it("loads on its own, answering the control panel", async () => {
        const { services } = await ModuleLoader.load([ControlPanelModule]);

        expect(services.get<IControlPanelService>(IControlPanelService)).toBeInstanceOf(ControlPanelService);
    });

    it("leaves a control panel already registered in place, as the workbench's load hands it the one its bootstrappers asked", async () => {
        const controlPanel = new ControlPanelService();
        const { services } = await ModuleLoader
            .configureServices(registration => registration.registerInstance<IControlPanelService, ControlPanelService>(IControlPanelService, controlPanel))
            .useModules([ControlPanelModule])
            .load();

        expect(services.get<IControlPanelService>(IControlPanelService)).toBe(controlPanel);
    });
});
