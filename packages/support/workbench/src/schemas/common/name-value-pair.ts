import * as zod from "zod";

export const nameValuePairSchema = zod.object({
    name: zod.string(),
    value: zod.string()
});