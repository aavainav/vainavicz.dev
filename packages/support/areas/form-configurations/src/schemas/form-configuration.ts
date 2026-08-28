import * as zod from "zod";

export type FormConfigurationType = zod.infer<typeof formConfigurationSchema>;

export const formConfigurationSchema = zod.object({
    name: zod.string(),
    path: zod.string(),
    title: zod.string()
}).loose();