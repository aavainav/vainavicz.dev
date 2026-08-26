export type SchemaConstructor<TSchema extends Schema> = new () => TSchema;

export interface ISchema {
}

/** Represents an abstract base class for defining schemas. */
export abstract class Schema implements ISchema {
    public static readonly symbol: Symbol = Symbol();
}
