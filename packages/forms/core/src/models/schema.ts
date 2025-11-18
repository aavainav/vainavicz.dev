export type SchemaConstructor<TSchema extends Schema> = new () => TSchema;

export interface ISchema {
}

/**
 * Represents an abstract base class for defining schemas.
 *
 * @implements ISchema
 */
export abstract class Schema implements ISchema {
    // A unique symbol to identify the Schema class
    public static symbol: Symbol = Symbol();
}