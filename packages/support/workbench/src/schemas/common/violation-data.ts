import zod from "zod";

export const violationDataSchema = zod.object({
    activeDate: zod.string(),
    amount: zod.string(),
    category: zod.string(),
    code: zod.string(),
    created: zod.string(),
    createdBy: zod.number(),
    description: zod.string(),
    disabled: zod.string(),
    expirationDate: zod.string(),
    favorite: zod.boolean(),
    id: zod.number(),
    lastUpdated: zod.string(),
    lastUpdatedBy: zod.number(),
    metadata: zod.object({
        applicationId: zod.number()
    }),
    otherCode: zod.string(),
    otherCode2: zod.string().optional(),
    userDefined1: zod.string(),
    userDefined2: zod.string().optional(),
    userDefined3: zod.string().optional(),
    userDefined4: zod.string().optional(),
    userDefined5: zod.string().optional()
});