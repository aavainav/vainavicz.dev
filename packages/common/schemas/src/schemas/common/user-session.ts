import * as zod from "zod";

export const userSessionSchema = zod.object({
    id: zod.string(),
    accessToken: zod.string(),
    refreshToken: zod.string(),
    applicationId: zod.number(),
    userId: zod.string(),
    agencyOri: zod.string(),
    email: zod.string().email(),
    firstName: zod.string().optional(),
    middleName: zod.string().optional(),
    lastName: zod.string().optional(),
    roleIds: zod.array(zod.number()).optional(),
});