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
    favorite: zod.string(),
    id: zod.number(),
    lastUpdated: zod.string(),
    lastUpdatedBy: zod.number(),
    metadata: zod.object({
        applicationId: zod.number()
    }),
    otherCode: zod.string(),
    otherCode2: zod.string(),
    userDefined1: zod.string(),
    userDefined2: zod.string(),
    userDefined3: zod.string(),
    userDefined4: zod.string(),
    userDefined5: zod.string()
});