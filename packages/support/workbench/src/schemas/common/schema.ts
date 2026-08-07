import * as zod from "zod";

export function createSchema<TSchema extends zod.ZodType>(schema: TSchema) {
    return zod.object({
        data: schema,
    });
}