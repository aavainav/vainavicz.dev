import * as zod from "zod";

export const sourceNumberTypeSchema = zod.object({
    formNumber: zod.string().optional(),
    numberType: zod.string().optional(),
    sourceType: zod.string().optional()
});

export type SourceNumberType = zod.infer<typeof sourceNumberTypeSchema>;
