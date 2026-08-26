/** An enum of logical operators used to combine filters or filter collections. */
export enum LogicalOperator {
    and = 0,
    or = 1
}

/** Defines a single filter condition. */
export interface IFilter {
    /** The field the filter is applied to. */
    readonly field: string;
    /** The comparison operator applied to the field, e.g. "=". */
    readonly operator: string;
    /** The value the field is compared against. */
    readonly value: unknown;
}

/** Defines a group of filters combined using a single logical operator. */
export interface IFilterCollection {
    /** The filters in the collection. */
    readonly filters: Array<IFilter>;
    /** The logical operator used to combine the filters. */
    readonly logic: LogicalOperator;
}

/** Defines a group of filter collections combined using a single logical operator, allowing nested and/or logic. */
export interface IFilterComposition {
    /** The filter collections in the composition. */
    readonly filters: Array<IFilterCollection>;
    /** The logical operator used to combine the filter collections. */
    readonly logic: LogicalOperator;
}
