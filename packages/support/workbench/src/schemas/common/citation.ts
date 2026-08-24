import * as zod from "zod";
import { createSchema } from "./schema";

export const citationDataSchema = zod.object({
    uniqueIdentifiers: zod.string().array()
});

export const citationSchema = createSchema<typeof citationDataSchema>(citationDataSchema);
export type CitationSchema = zod.infer<typeof citationSchema>;