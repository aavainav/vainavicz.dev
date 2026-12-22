import { describe, expect, it, vi } from "vitest";

import { RecordService } from "../src/services";

describe("RecordService", () => {
    it("raises each batch it is handed as it came, a record handed twice raised twice", () => {
        const recordService = new RecordService();
        const received = vi.fn<(records: ReadonlyArray<unknown>) => void>();
        recordService.onReceived(received);

        recordService.receive([{ id: "record-1" }]);
        recordService.receive([{ id: "record-1" }, { id: "record-2" }]);

        expect(received.mock.calls).toEqual([[[{ id: "record-1" }]], [[{ id: "record-1" }, { id: "record-2" }]]]);
    });
});
