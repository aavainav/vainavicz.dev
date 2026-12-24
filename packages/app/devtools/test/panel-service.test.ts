import { describe, expect, it, vi } from "vitest";

import { PanelService } from "../src/services";

describe("PanelService", () => {
    it("starts closed", () => {
        expect(new PanelService().tab).toBeUndefined();
    });

    it("opens at a tab and closes, raising each change, and nothing when nothing changes", () => {
        const panelService = new PanelService();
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
        const panelService = new PanelService();

        panelService.toggle("services");
        expect(panelService.tab).toBe("services");

        panelService.toggle("services");
        expect(panelService.tab).toBeUndefined();
    });

    it("moves to a tab whose toggle is pressed while another is open, rather than closing", () => {
        const panelService = new PanelService();
        panelService.open("services");

        panelService.toggle("events");
        expect(panelService.tab).toBe("events");
    });

    it("shows the services as a table until the view is set, raising each change, and nothing when nothing changes", () => {
        const panelService = new PanelService();
        const changed = vi.fn();
        panelService.onViewChanged(changed);
        expect(panelService.view).toBe("table");

        panelService.setView("graph");
        panelService.setView("graph");
        expect(panelService.view).toBe("graph");

        panelService.setView("table");
        expect(changed.mock.calls).toEqual([["graph"], ["table"]]);
    });
});
