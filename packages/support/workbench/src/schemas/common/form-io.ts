import * as zod from "zod";

type FormComponentNode = { [key: string]: unknown } & {
    components?: (FormComponentNode | unknown[])[];
    columns?: FormColumnNode[];
};

type FormColumnNode = { [key: string]: unknown } & {
    components?: (FormComponentNode | unknown[])[];
};

export const formComponentSchema: zod.ZodType<FormComponentNode> = zod.lazy(() =>
    zod.looseObject({
        key: zod.string().optional(),
        type: zod.string().optional(),
        label: zod.string().optional(),
        components: zod.array(zod.union([formComponentSchema, zod.array(zod.unknown())])).optional(),
        columns: zod.array(formColumnSchema).optional(),
    })
);

export const formColumnSchema: zod.ZodType<FormColumnNode> = zod.lazy(() =>
    zod.looseObject({
        pull: zod.number().optional(),
        push: zod.number().optional(),
        size: zod.string().optional(),
        width: zod.number().optional(),
        offset: zod.number().optional(),
        components: zod.array(zod.union([formComponentSchema, zod.array(zod.unknown())])).optional(),
    })
);

export const formConditionPartSchema = zod.looseObject({
    type: zod.enum(["new", "existing"]),
    operator: zod.looseObject({ name: zod.string() }).optional(),
    condition: zod.string().optional(),
    description: zod.string().optional(),
});

export const formConditionSchema = zod.looseObject({
    key: zod.string(),
    name: zod.string(),
    parts: zod.array(formConditionPartSchema),
    conjunction: zod.string(),
});

export const formVariableSchema = zod.looseObject({
    key: zod.string(),
    name: zod.string(),
    valueSource: zod.string(),
});

export const formSettingsSchema = zod.looseObject({
    variables: zod.array(formVariableSchema),
    conditions: zod.array(formConditionSchema),
});

export const formioConfigurationSchema = zod.looseObject({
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
});

export type FormIOConfiguration = zod.infer<typeof formioConfigurationSchema>;
