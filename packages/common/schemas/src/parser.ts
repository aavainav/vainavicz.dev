import * as zod from "zod";

type ZodErrorResult = { success: false, error: zod.ZodError };
type ZodSuccessResult<T> = { success: true, data: T };
type ZodParseResult<T> = ZodSuccessResult<T> | ZodErrorResult;

export interface ISchemaParser<TSchema> {
    /** Parse the data against the provided schema. */
    parse: (data: unknown) => ZodParseResult<TSchema>;
}

export function createParser<TSchema>(schema: zod.Schema<TSchema>): ZodSchemaParser<TSchema> {
    return new ZodSchemaParser<TSchema>(schema);
}

/** Defines the zod schema parser. This will parse the input data against the defined schema. */
export class ZodSchemaParser<TSchema> implements ISchemaParser<TSchema> {
    constructor(private readonly schema: zod.Schema<TSchema>) { }

    public parse(data: unknown): ZodParseResult<TSchema> {
        const result = this.schema.safeParse(data);
        
        if (this.isSuccess(result)) {
            return { success: true, data: result.data };
        }
        
        return { success: false, error: result.error };
    }

    private isSuccess<T>(result: ZodParseResult<T>): result is ZodSuccessResult<T> {
        return result.success;
    }
}