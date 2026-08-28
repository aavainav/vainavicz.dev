import * as zod from "zod";

export type FormConfigurationType = zod.infer<typeof formConfigurationSchema>;

export const formConfigurationSchema = zod.looseObject({
    name: zod.string(),
    path: zod.string(),
    title: zod.string()
});