import { createService, Singleton } from "@shrub/core";
import * as zod from "zod";
import { IStorageService } from "@app/workbench";
import { IRecordService } from "@areas/workspace";
import { IEvent, EventEmitter } from "@common/event-emitter";

import { composeMessage, IMessage } from "../compose-message";

export const IRecordsBotService = createService<IRecordsBotService>("records-bot-service");

/** Defines what the bot has done this session: what it posted, and the tally of what it heard. */
export interface IBotActivity {
    /** What it has posted, oldest first. */
    readonly messages: ReadonlyArray<IMessage>;
    /** How many records it has heard, and what it did with them. */
    readonly tally: ITally;
}

/** Defines the records bot: it hears every audit record a preview page sends the site, and posts each workflow transition to #reports, once. What it has done is kept for the session. */
export interface IRecordsBotService {
    /** What the bot has done this session. */
    readonly activity: IBotActivity;
    /** Raised with what the bot has done, after each batch of records it hears. */
    readonly onChanged: IEvent<IBotActivity>;
}

/** Defines how many records the bot has heard, and what it did with them: each one heard was posted, repeated or passed over. */
export interface ITally {
    /** Every record heard. */
    readonly heard: number;
    /** Records that aren't a workflow transition, or aren't a record at all. */
    readonly passedOver: number;
    /** Workflow transitions posted. */
    readonly posted: number;
    /** Records heard before, by id, which are never posted twice. */
    readonly repeated: number;
}

/** What the bot has done, as a schema to check what storage hands back. */
const activitySchema = zod.object({
    messages: zod.array(zod.object({ at: zod.number(), recordId: zod.string(), text: zod.string() })),
    tally: zod.object({ heard: zod.number(), passedOver: zod.number(), posted: zod.number(), repeated: zod.number() })
});

/** What the bot has done before it hears anything. */
const quiet: IBotActivity = { messages: [], tally: { heard: 0, passedOver: 0, posted: 0, repeated: 0 } };

/** A record, as far as telling one from another goes. */
const recordSchema = zod.object({ id: zod.string() });

/** The tally with one more record heard, and one more of what the bot did with it. */
function count(tally: ITally, outcome: Exclude<keyof ITally, "heard">): ITally {
    return { ...tally, heard: tally.heard + 1, [outcome]: tally[outcome] + 1 };
}

/** Holds what the bot has done, kept in session storage, and the ids of the records it has heard, in memory; it hears the records from the moment it is made. */
@Singleton
export class RecordsBotService implements IRecordsBotService {
    private readonly changed = new EventEmitter<IBotActivity>("records-bot-changed");
    private current: IBotActivity;
    // a record can arrive twice, and is posted once; a reload loads the page that raised them afresh, so past one
    // only the records posted need remembering
    private readonly heard: Set<string>;
    private readonly storageKey = "records-bot";

    constructor(
        @IRecordService private readonly recordService: IRecordService,
        @IStorageService private readonly storageService: IStorageService) {
        this.current = this.storageService.get("session", this.storageKey, activitySchema) ?? quiet;
        this.heard = new Set(this.current.messages.map(message => message.recordId));
        this.recordService.onReceived(records => this.hear(records));
    }

    get activity(): IBotActivity { return this.current; }

    get onChanged(): IEvent<IBotActivity> { return this.changed.event; }

    private hear(records: ReadonlyArray<unknown>): void {
        if (records.length === 0) {
            return;
        }

        let { messages, tally } = this.current;
        for (const record of records) {
            const id = recordSchema.safeParse(record);
            if (id.success && this.heard.has(id.data.id)) {
                tally = count(tally, "repeated");
                continue;
            }

            if (id.success) {
                this.heard.add(id.data.id);
            }

            const message = composeMessage(record);
            if (message) {
                messages = [...messages, message];
                tally = count(tally, "posted");
            } else {
                tally = count(tally, "passedOver");
            }
        }

        this.current = { messages, tally };
        this.storageService.set("session", this.storageKey, this.current);
        void this.changed.emit(this.current);
    }
}
