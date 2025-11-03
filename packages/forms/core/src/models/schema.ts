export type SchemaConstructor<TSchema extends ISchema> = new () => TSchema;

/**
 * Represents a schema with a readonly name property.
 */
export interface ISchema {
    readonly name: string;
}