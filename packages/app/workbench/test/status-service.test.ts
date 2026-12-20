import { describe, expect, it, vi } from "vitest";

import { StatusService } from "../src/services";

describe("StatusService", () => {
    it("starts with nothing to say", () => {
        expect(new StatusService().entries).toEqual([]);
    });

    it("keeps the entries a page sets, and raises them", () => {
        const statusService = new StatusService();
        const changed = vi.fn<(entries: string[]) => void>();
        statusService.onChanged(changed);

        statusService.setEntries(["forms.project.ts", "12 lines · TypeScript"]);

        expect(statusService.entries).toEqual(["forms.project.ts", "12 lines · TypeScript"]);
        expect(changed).toHaveBeenCalledWith(["forms.project.ts", "12 lines · TypeScript"]);
    });
});
