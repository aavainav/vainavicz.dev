export type Filter<TData> = (data: TData) => boolean;

export interface IFilterable<TData> {
    applyFilter(filter: Filter<TData>): IFilterRef<TData>;
    removeFilters(): void;
}

export interface IFilterRef<TData> {
    remove(): void;
    replace(filter: Filter<TData>): void;
}