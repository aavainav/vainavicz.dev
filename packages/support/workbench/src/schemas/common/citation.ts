import * as zod from "zod";

export const citationSchema = zod.object({
    uniqueIdentifiers: zod.string().array()
});

export type CitationSchema = zod.infer<typeof citationSchema>;