import { afterEach, describe, expect, it, vi } from "vitest";
import * as zod from "zod";

import { PanelService, StorageService } from "../src/services";

describe("PanelService", () => {
    afterEach(() => sessionStorage.clear());

    it("starts closed", () => {
        expect(new PanelService(new StorageService()).tab).toBeUndefined();
    });

    it("opens at a tab and closes, raising each change, and nothing when nothing changes", () => {
        const panelService = new PanelService(new StorageService());
        const changed = vi.fn();
        panelService.onChanged(changed);

        panelService.open("services");
        panelService.open("services");
        expect(panelService.tab).toBe("services");

        panelService.close();
        panelService.close();
        expect(panelService.tab).toBeUndefined();
        expect(changed.mock.calls).toEqual([["services"], [undefined]]);
    });

    it("toggles a tab: opens it while closed, and closes it while open", () => {
        const panelService = new PanelService(new StorageService());

        panelService.toggle("services");
        expect(panelService.tab).toBe("services");

        panelService.toggle("services");
        expect(panelService.tab).toBeUndefined();
    });

    it("moves to a tab whose toggle is pressed while another is open, rather than closing", () => {
        const panelService = new PanelService(new StorageService());
        panelService.open("services");

        panelService.toggle("events");
        expect(panelService.tab).toBe("events");
    });

    it("keeps the tab open for the session, and keeps nothing once it closes", () => {
        const storageService = new StorageService();
        const panelService = new PanelService(storageService);

        panelService.open("services");
        expect(new PanelService(storageService).tab).toBe("services");

        panelService.close();
        expect(storageService.get("session", "panel", zod.string())).toBeUndefined();
        expect(new PanelService(storageService).tab).toBeUndefined();
    });

    it("passes over a kept value that isn't a tab", () => {
        const storageService = new StorageService();
        storageService.set("session", "panel", "terminal");

        expect(new PanelService(storageService).tab).toBeUndefined();
    });

    it("shows the services as a table until the view is set, raising each change, and nothing when nothing changes", () => {
        const panelService = new PanelService(new StorageService());
        const changed = vi.fn();
        panelService.onViewChanged(changed);
        expect(panelService.view).toBe("table");

        panelService.setView("graph");
        panelService.setView("graph");
        expect(panelService.view).toBe("graph");

        panelService.setView("table");
        expect(changed.mock.calls).toEqual([["graph"], ["table"]]);
    });

    it("keeps the view for the session", () => {
        const storageService = new StorageService();

        new PanelService(storageService).setView("graph");
        expect(new PanelService(storageService).view).toBe("graph");
    });

    it("passes over a kept value that isn't a view", () => {
        const storageService = new StorageService();
        storageService.set("session", "panel-view", "chart");

        expect(new PanelService(storageService).view).toBe("table");
    });
});
