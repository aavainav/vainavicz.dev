import { IModel, IModelAttributes, IModelValidation } from "./model";
import * as zod from "zod";

type ZodErrorResult = { success: false, error: zod.ZodError };
type ZodSuccessResult<T> = { success: true, data: T };
type ZodParseResult<T> = ZodSuccessResult<T> | ZodErrorResult;

/** Creates model validation that uses a zod schema to validate its attributes. */
export function createValidation<TAttributes extends IModelAttributes, TModel extends IModel<TAttributes>>(schema: zod.Schema<TAttributes>): IModelValidation<TAttributes, TModel> {
    return {
        validateAttribute: (model, attribute) => {
            const result: ZodParseResult<any> = isZodObject(schema)
                ? schema.pick(<{ [k in keyof TAttributes]?: true | undefined; }>{ [attribute]: true }).safeParse(model)
                : schema.safeParse(model);

            if (isSuccess(result)) {
                return model;
            }

            const errorMessage = getErrorMessage(result.error, <string>attribute);
            return errorMessage ? model.setErrorMessage(attribute, errorMessage) : model;
        },
        validateModel: model => {
            const result = schema.safeParse(model);
            return isSuccess(result) ? model : setModelErrors(model, result.error);
        }
    };
}

function getErrorMessage(error: zod.ZodError, attribute: string): string {
    const fieldErrors: Record<string, string[]> = getFieldErrors(error);
    return fieldErrors[attribute] && fieldErrors[attribute].length ? fieldErrors[attribute][0] : "";
}

function isSuccess<T>(result: ZodParseResult<T>): result is ZodSuccessResult<T> {
    return result.success;
}

function isZodObject(schema: any): schema is zod.ZodObject<any> {
    return (<zod.ZodObject<any>>schema).pick !== undefined;
}

function setModelErrors<TAttributes extends IModelAttributes, TModel extends IModel<TAttributes>>(model: TModel, error: zod.ZodError): TModel {
    const fieldErrors: Record<string, string[]> = getFieldErrors(error);
    return Object.keys(fieldErrors).reduce(
        (current, key) => current.setErrorMessage(<keyof TAttributes>key, getErrorMessage(error, key)),
        model
    );
}

function getFieldErrors(error: zod.ZodError): Record<string, string[]> {
    const fieldErrors: Record<string, string[]> = {};
    for (const issue of error.issues) {
        if (issue.path && issue.path.length > 0) {
            const key = String(issue.path[0]);
            if (!fieldErrors[key]) fieldErrors[key] = [];
            fieldErrors[key].push(issue.message);
        }
    }

    return fieldErrors;
}