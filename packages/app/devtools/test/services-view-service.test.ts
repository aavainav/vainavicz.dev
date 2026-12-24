import { describe, expect, it, vi } from "vitest";

import { ServicesViewService } from "../src/services";

describe("ServicesViewService", () => {
    it("shows the services as a table until the view is set, raising each change, and nothing when nothing changes", () => {
        const servicesViewService = new ServicesViewService();
        const changed = vi.fn();
        servicesViewService.onChanged(changed);
        expect(servicesViewService.view).toBe("table");

        servicesViewService.setView("graph");
        servicesViewService.setView("graph");
        expect(servicesViewService.view).toBe("graph");

        servicesViewService.setView("table");
        expect(changed.mock.calls).toEqual([["graph"], ["table"]]);
    });
});
