import * as zod from "zod";

type ZodErrorResult = { success: false, error: zod.ZodError };
type ZodSuccessResult<T> = { success: true, data: T };
type ZodParseResult<T> = ZodSuccessResult<T> | ZodErrorResult;

export interface ISchemaValidation<TSchema> {
    validateSchema: () => ZodParseResult<TSchema>;
}

export function createValidation<TSchema>(schema: zod.Schema<TSchema>): ISchemaValidation<TSchema> {
    return {
        validateSchema: () => {
            const result = schema.safeParse(model);
            if (!isSuccess(result)) {
                setModelErrors(model, result.error);
            }
        }
    };
}