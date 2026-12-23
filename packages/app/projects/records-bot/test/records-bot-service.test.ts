import { afterEach, describe, expect, it, vi } from "vitest";
import { StorageService } from "@app/workbench";
import { RecordService } from "@areas/workspace";

import { IBotActivity, RecordsBotService } from "../src/services/records-bot";
import { createTransition } from "./records";

/** A crash report's identity, as its records carry it. */
const crashReport = { id: "report-2", name: "Demo Crash Report", reportNumber: "2600001", revision: 2, version: "2026.10" };

/** A bot listening to the record service given, keeping what it does in the session's storage. */
function createBot(recordService: RecordService): RecordsBotService {
    return new RecordsBotService(recordService, new StorageService());
}

describe("RecordsBotService", () => {
    afterEach(() => {
        sessionStorage.clear();
    });

    it("posts each workflow transition a preview page sends, oldest first", () => {
        const recordService = new RecordService();
        const bot = createBot(recordService);

        recordService.receive([createTransition()]);
        recordService.receive([createTransition({ form: crashReport, id: "record-2", title: "Submit for review", transition: "submit" })]);

        expect(bot.activity.messages.map(message => message.text)).toEqual(["Demo Citation DC-2026-0001 issued by Sergeant Rivera", "Demo Crash Report 2600001 submitted for review by Sergeant Rivera"]);
        expect(bot.activity.tally).toEqual({ heard: 2, passedOver: 0, posted: 2, repeated: 0 });
    });

    it("posts a record once, however often it arrives, counting each time after the first as repeated", () => {
        const recordService = new RecordService();
        const bot = createBot(recordService);

        recordService.receive([createTransition(), createTransition()]);
        recordService.receive([createTransition()]);

        expect(bot.activity.messages).toHaveLength(1);
        expect(bot.activity.tally).toEqual({ heard: 3, passedOver: 0, posted: 1, repeated: 2 });
    });

    it("passes over a record that isn't a workflow transition, or isn't a record at all, counting it", () => {
        const recordService = new RecordService();
        const bot = createBot(recordService);

        recordService.receive([createTransition({ id: "record-2", kind: "saved" }), { kind: "form-loaded" }, "issued"]);

        expect(bot.activity.messages).toEqual([]);
        expect(bot.activity.tally).toEqual({ heard: 3, passedOver: 3, posted: 0, repeated: 0 });
    });

    it("raises what it has done after each batch it hears, and nothing for a batch of none", () => {
        const recordService = new RecordService();
        const bot = createBot(recordService);
        const changed = vi.fn<(activity: IBotActivity) => void>();
        bot.onChanged(changed);

        recordService.receive([]);
        recordService.receive([createTransition()]);

        expect(changed.mock.calls).toEqual([[bot.activity]]);
    });

    it("keeps what it has done for the session, so after a reload it starts there and never posts a record twice", () => {
        const before = new RecordService();
        createBot(before);
        before.receive([createTransition()]);

        const recordService = new RecordService();
        const bot = createBot(recordService);
        recordService.receive([createTransition()]);

        expect(bot.activity.messages.map(message => message.recordId)).toEqual(["record-1"]);
        expect(bot.activity.tally).toEqual({ heard: 2, passedOver: 0, posted: 1, repeated: 1 });
    });

    it("starts afresh from a kept value that isn't what it has done", () => {
        new StorageService().set("session", "records-bot", { messages: "none" });

        expect(createBot(new RecordService()).activity).toEqual({ messages: [], tally: { heard: 0, passedOver: 0, posted: 0, repeated: 0 } });
    });
});
