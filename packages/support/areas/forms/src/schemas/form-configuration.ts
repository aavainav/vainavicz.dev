import * as zod from "zod";

export type FormConfiguration = zod.infer<typeof formConfigurationSchema>;

export const formConfigurationSchema = zod.object({
});