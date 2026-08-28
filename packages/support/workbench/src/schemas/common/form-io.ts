import * as zod from "zod";

type FormComponentNode = { [key: string]: unknown } & {
    components?: (FormComponentNode | unknown[])[];
    columns?: FormColumnNode[];
};

type FormColumnNode = { [key: string]: unknown } & {
    components?: (FormComponentNode | unknown[])[];
};

export const formComponentSchema: zod.ZodType<FormComponentNode> = zod.lazy(() =>
    zod.object({
        key: zod.string().optional(),
        type: zod.string().optional(),
        label: zod.string().optional(),
        components: zod.array(zod.union([formComponentSchema, zod.array(zod.unknown())])).optional(),
        columns: zod.array(formColumnSchema).optional(),
    }).loose()
);

export const formColumnSchema: zod.ZodType<FormColumnNode> = zod.lazy(() =>
    zod.object({
        pull: zod.number().optional(),
        push: zod.number().optional(),
        size: zod.string().optional(),
        width: zod.number().optional(),
        offset: zod.number().optional(),
        components: zod.array(zod.union([formComponentSchema, zod.array(zod.unknown())])).optional(),
    }).loose()
);

export const formConditionPartSchema = zod.object({
    type: zod.enum(["new", "existing"]),
    operator: zod.object({ name: zod.string() }).loose().optional(),
    condition: zod.string().optional(),
    description: zod.string().optional(),
}).loose();

export const formConditionSchema = zod.object({
    key: zod.string(),
    name: zod.string(),
    parts: zod.array(formConditionPartSchema),
    conjunction: zod.string(),
}).loose();

export const formVariableSchema = zod.object({
    key: zod.string(),
    name: zod.string(),
    valueSource: zod.string(),
}).loose();

export const formSettingsSchema = zod.object({
    variables: zod.array(formVariableSchema),
    conditions: zod.array(formConditionSchema),
}).loose();

export const formioConfigurationSchema = zod.object({
    tag: zod.string(),
    name: zod.string(),
    path: zod.string(),
    type: zod.string(),
    title: zod.string(),
    display: zod.string(),
    project: zod.string(),
    settings: formSettingsSchema,
    formTypes: zod.array(zod.string()),
    revisions: zod.string(),
    components: zod.array(zod.union([formComponentSchema, zod.array(zod.unknown())])),
}).loose();

export type FormIOConfiguration = zod.infer<typeof formioConfigurationSchema>;
