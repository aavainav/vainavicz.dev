/** The text of `records-bot/compose-message.ts`, the file the workspace shows for the records bot: this package's own `src/compose-message.ts`, the rules the bot posts by. */
export const source = `import * as zod from "zod";

/** Defines a message the bot posts to #reports: what it says, and the record it was posted for. */
export interface IMessage {
    /** When the record says it happened, in milliseconds since the epoch. */
    readonly at: number;
    /** Identifies the record it was posted for. */
    readonly recordId: string;
    /** What it says: \`Demo Citation DC-2026-0001 issued by Sergeant Rivera\`. */
    readonly text: string;
}

/** The channel the bot posts to. */
export const channel = "#reports";

/** What the bot reads of a record: a workflow transition's, and no more than it posts. Not the note, which someone typed and could name a person. */
const transitionSchema = zod.object({
    at: zod.number(),
    by: zod.object({ name: zod.string(), rank: zod.string().optional() }).optional(),
    form: zod.object({ name: zod.string(), reportNumber: zod.string().optional() }),
    id: zod.string(),
    kind: zod.literal("workflow-transition"),
    title: zod.string().optional(),
    transition: zod.string()
});

/** What a report has been, by the transition its record names, to follow the report's name. */
const verbs: Readonly<Record<string, string>> = {
    issue: "issued",
    submit: "submitted for review"
};

/** What the bot posts for a record: a line for a workflow transition, or \`undefined\` for anything else, which it passes over. */
export function composeMessage(record: unknown): IMessage | undefined {
    const parsed = transitionSchema.safeParse(record);
    if (!parsed.success) {
        return undefined;
    }

    const { at, by, form, id, title, transition } = parsed.data;
    const report = \`\${form.name} \${form.reportNumber ?? "(unnumbered)"}\`;
    // a transition the bot has no words for goes by what its workflow calls it
    const happened = Object.hasOwn(verbs, transition) ? \` \${verbs[transition]}\` : \`: \${title ?? transition}\`;
    const who = by ? \` by \${by.rank ? \`\${by.rank} \${by.name}\` : by.name}\` : "";

    return { at, recordId: id, text: \`\${report}\${happened}\${who}\` };
}`;
