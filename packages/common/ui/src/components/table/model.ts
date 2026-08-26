import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { IFilterable, Filter, IFilterRef } from "../../utils/filterable";

export type TableColumn<TData = any> = ITableActionColumn<TData> | ITableComponentColumn<TData> | ITableValueColumn<TData>;
export type TableColumnAlignment = "center" | "end" | "start";
export type TableColumnColor = "primary" | "secondary" | "success" | "danger" | "warning" | "info" | "light" | "dark" | "muted";
export type TableColumnColorSelector = "hover";
export type TableColumnVisibility = "default" | "hover";

export type CompareFunction<TData> = (lhs: TData, rhs: TData) => number;
export type SortOrderDirection = "asc" | "desc";

/** Defines the layout and items for a table. */
export interface ITable<TData = any> {
    /** The list of columns for the table. */
    readonly columns: Array<TableColumn<TData>>;
    /** True if the table loads pages asynchronously. */
    readonly isAsync: boolean;
    /** True if an error has occurred trying to load data into the table. */
    readonly isError: boolean;
    /** True if the table is readonly. */
    readonly isReadonly: boolean;
    /** True if the table is currently loading items. */
    readonly loading: boolean;
    /** The current page of items. */
    readonly current: Array<TData>;
    /** The current page number the items in the table represent. */
    readonly page: number;
    /** The maximum number of rows per page in the table. */
    readonly pageSize: number;
    /** The currently pending page when performing an async request for items. */
    readonly pending?: number;
    /** The last page number for the items. */
    readonly last: number;
    /** Gets a key for the specified item. */
    getKey(item: TData): any;
    /** Indicates if the table has a header; otherwise, false. */
    hasHeader(): boolean;
    /** Handles loading the specified page of items. */
    loadPage(page: number): void;
    /** Reloads the current page. */
    reloadPage(): void;
    /** Replaces an item in the table based on the item's key; this is useful when wanting to refresh/update a single item without needing to refresh the table. */
    replaceItem(item: TData): void;    
    /** Sets the page size for the table. */
    setPageSize(size: number): void;
}

/** Defines a table whose data is local to the client. */
export interface IDataTable<TData = any> extends ITable<TData>, IFilterable<TData> {
    /** Adds new items to the table in the expected sort order. */
    add(...items: TData[]): void;
    /** Forces the table to apply the current filters against the items in the table. */
    applyFilters(): void;
    /** Forces a re-sort of the table using the current sorting options. */
    applySort(): void;
    /** Appends new items to the end of the table. */
    push(...items: TData[]): void;
    /** Removes an item with the specified key. */
    removeItem(key: any): boolean;
    /** Handles sorting the items and updating the page items accordingly. */
    sort(optionsOrCallback: ITableSort<TData> | CompareFunction<TData>): void;
}

/** Defines the result for fetching data for the async data table. */
export interface IAsyncDataTableResult<TData = any> { 
    data: Array<TData>; 
    totalRecords: number;
}

/** Defines options for using the async data table, which will fetch results async per page number/size. */
export interface IUseAsyncDataTableOptions<TData = any> {
    readonly columns: Array<TableColumn<TData>>;
    readonly isReadonly?: boolean;
    readonly pageSize?: number;
    readonly getKey: (item: TData) => any;
    fetchPage(page: number, pageSize: number): Promise<IAsyncDataTableResult>;
}

/** Defines options for using the data table, which will filter items based on an in memory cache. */
export interface IUseDataTableOptions<TData = any> {
    readonly columns: Array<TableColumn<TData>>;
    readonly items: Array<TData> | Promise<Array<TData>> | (() => Promise<Array<TData>>);
    readonly autoExpand?: boolean;
    readonly expandOnClick?: boolean;
    readonly isReadonly?: boolean;
    readonly orderBy?: keyof TData;
    readonly pageSize?: number;
    readonly sortDirection?: SortOrderDirection;
    readonly getKey: (item: TData) => any;
}

export interface ITableColumnInteraction<TData = any> {
    /** A callback that gets invoked when the table cell has been clicked. */
    readonly onClick?: (item: TData) => void;
    /** True if a pointer cursor should be shown on hover; the default is false. */
    readonly pointer?: boolean;
}

/** Defines properties for the content layout inside a column. */
export interface ITableColumnLayout {
    readonly align?: TableColumnAlignment;
    readonly verticalAlign?: TableColumnAlignment;
    readonly visibility?: TableColumnVisibility;
    readonly width?: string;
}

/** Defines a column in the table intended to provide the user one or more actions. */
export interface ITableActionColumn<TData = any> extends ITableColumnLayout {
    /** Controls the visual appearance for the action column; the default is auto. */
    readonly appearance?: "auto" | "buttons" | "menu";
    /** The title for the table column. */
    readonly title?: string;
    /** Provides a list of actions for a table cell. */
    actions(item: TData): Array<ITableCellAction>;
}

/** Defines a column in the table for rendering a custom component. */
export interface ITableComponentColumn<TData = any> extends ITableColumnInteraction<TData>, ITableColumnLayout {
    /** The title for the table column. */
    readonly title?: string;
    /** Determines if the row item should be injected into the component as a property named 'item'; the default is true. */
    readonly injectItem?: boolean;
    /** Provides a component to render for a table cell; the item will be passed as a prop to the component. */
    component(): React.ExoticComponent<React.ComponentType<TData>>;
    /** Provides optional properties to pass to the table column component.  */
    componentProps?(item: TData): any;
}

/** Defines a column in the table intended to show a specific value. */
export interface ITableValueColumn<TData = any> extends ITableColumnInteraction<TData>, ITableColumnLayout {
    /** The title for the table column. */
    readonly title?: string;
    /** An optional color for the value being rendered in the table column. */
    readonly color?: TableColumnColor;
    /** Determines when the color will be applied to the column; if not defined, the color will always be applied. */
    readonly colorSelector?: TableColumnColorSelector;
    /** Provides a value that will be rendered for a table cell. */
    value(item: TData): string;
}

/** Defines an action for a table cell. */
export interface ITableCellAction {
    /** An optional callback for the action that will be invoked when the action is triggered. */
    readonly callback?: () => void;
    /** True to render the action but make it disabled; the default is false. */
    readonly disabled?: boolean;
    /** An icon for the action. */
    readonly icon?: string;
    /** A link if the action should redirect the user. */
    readonly link?: string;
    /** Text for the action. */
    readonly text?: string | (() => string);
    /** Text for a tooltip when rendered as an icon button. */
    readonly tooltip?: string | (() => string);
}

/** Defines options for sorting a table. */
export interface ITableSort<TData> {
    readonly key: keyof TData;
    readonly direction: SortOrderDirection;
}

/** Defines the hook used for creating a table whose pages are loaded on demand from an async source, e.g. a server-paginated api. */
export function useAsyncDataTable<TData = any>(options: IUseAsyncDataTableOptions<TData>): ITable<TData> {
    const [current, setCurrent] = useState<TData[]>([]);
    const [page, setPage] = useState<number>(1);
    const [pending, setPending] = useState<number | undefined>(1);
    const [pageSize, setPageSizeState] = useState<number>(options.pageSize || 10);
    const [totalRecords, setTotalRecords] = useState<number>(0);
    const [loading, setLoading] = useState<boolean>(true);
    const [isError, setIsError] = useState<boolean>(false);
    const [requestId, setRequestId] = useState<number>(0);

    const optionsRef = useRef(options);
    optionsRef.current = options;

    const last = Math.ceil(totalRecords / pageSize) || 1;

    useEffect(() => {
        let isMounted = true;
        setLoading(true);
        setIsError(false);

        const targetPage = pending ?? page;

        const loadData = async () => {
            try {
                const result = await optionsRef.current.fetchPage(targetPage, pageSize);
                if (isMounted) {
                    setCurrent(result.data);
                    setTotalRecords(result.totalRecords);
                    setPage(targetPage);
                    setPending(undefined);
                    setLoading(false);
                }
            } catch (err) {
                if (isMounted) {
                    setIsError(true);
                    setLoading(false);
                    setPending(undefined);
                }
            }
        };

        loadData();
        return () => { isMounted = false; };
    }, [requestId]);

    const loadPage = useCallback((newPage: number) => {
        if (newPage < 1 || newPage > last || newPage === page) return;
        setPending(newPage);
        setRequestId(id => id + 1);
    }, [last, page]);

    const reloadPage = useCallback(() => {
        setPending(page);
        setRequestId(id => id + 1);
    }, [page]);

    const setPageSize = useCallback((size: number) => {
        setPageSizeState(size);
        setPending(1);
        setRequestId(id => id + 1);
    }, []);

    const replaceItem = useCallback((updatedItem: TData) => {
        setCurrent(prev => {
            const key = options.getKey(updatedItem);
            const index = prev.findIndex(item => options.getKey(item) === key);
            if (index === -1) return prev;
            const copy = [...prev];
            copy[index] = updatedItem;
            return copy;
        });
    }, [options]);

    const hasHeader = useCallback(() => {
        return options.columns.some(col => !!col.title);
    }, [options.columns]);

    return {
        columns: options.columns,
        current,
        isAsync: true,
        isError,
        isReadonly: options.isReadonly === true,
        loading,
        page,
        pageSize,
        pending,
        last,
        getKey: options.getKey,
        hasHeader,
        loadPage,
        reloadPage,
        replaceItem,
        setPageSize,
    };
}

/** Defines the hook used for creating data table instances. */
export function useDataTable<TData = any>(options: IUseDataTableOptions<TData>): IDataTable<TData> {
    const [items, setItems] = useState<TData[]>([]);
    
    const [isAsync] = useState<boolean>(false);
    const [isError, setIsError] = useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(true);
    
    const [page, setPage] = useState<number>(1);
    const [pageSize, setPageSizeState] = useState<number>(options.pageSize || 10);
    const [filters, setFilters] = useState<Filter<TData>[]>([]);
    
    const [sortState, setSortState] = useState<ITableSort<TData> | CompareFunction<TData> | undefined>(
        options.orderBy && options.sortDirection
        ? { key: options.orderBy, direction: options.sortDirection }
        : undefined
    );

    const optionsRef = useRef(options);
    optionsRef.current = options;

    useEffect(() => {
        let isMounted = true;
        setLoading(true);

        const loadData = async () => {
            try {
                const currentOptions = optionsRef.current;
                const resolvedItems = typeof currentOptions.items === "function" 
                    ? await currentOptions.items() 
                    : await Promise.resolve(currentOptions.items);
                
                if (isMounted) {
                    setItems(resolvedItems);
                    setLoading(false);
                }
            } catch (err) {
                if (isMounted) {
                    setIsError(true);
                    setLoading(false);
                }
            }
        };

        loadData();
        return () => { isMounted = false; };
    }, []);

    const filteredAndSortedItems = useMemo(() => {
        let result = [...items];

        if (filters.length > 0) {
            result = result.filter(item => filters.every(predicate => predicate(item)));
        }

        if (!sortState) return result;

        if (typeof sortState === "function") {
            return result.sort(sortState);
        }

        const { key, direction } = sortState;
        return result.sort((lhs, rhs) => {
            let res = 0;
            if (lhs[key] === rhs[key]) res = 0;
            else if (lhs[key] === null) res = 1;
            else if (rhs[key] === null) res = -1;
            else if (lhs[key] === undefined) res = 1;
            else if (rhs[key] === undefined) res = -1;
            else if (lhs[key] < rhs[key]) res = -1;
            else res = 1;

            return direction === "asc" ? res : -res;
        });
    }, [items, filters, sortState]);

    const last = Math.ceil(filteredAndSortedItems.length / pageSize) || 1;
    
    const current = useMemo(() => {
        const start = (page - 1) * pageSize;
        return filteredAndSortedItems.slice(start, start + pageSize);
    }, [filteredAndSortedItems, page, pageSize]);

    const loadPage = useCallback((newPage: number) => {
        if (newPage >= 1 && newPage <= last) {
            setPage(newPage);
        }
    }, [last]);

    const reloadPage = useCallback(() => {
        setPage(page => page);
    }, []);

    const setPageSize = useCallback((size: number) => {
        setPageSizeState(size);
        setPage(1);
    }, []);

    const add = useCallback((...newItems: TData[]) => {
        setItems(prev => [...prev, ...newItems]);
    }, []);

    const push = useCallback((...newItems: TData[]) => {
        setItems(prev => [...prev, ...newItems]);
    }, []);

    const removeItem = useCallback((key: any) => {
        let removed = false;
        setItems(prev => {
            const index = prev.findIndex(item => options.getKey(item) === key);
            if (index !== -1) {
                removed = true;
                const copy = [...prev];
                copy.splice(index, 1);
                return copy;
            }
            return prev;
        });
        return removed;
    }, [options]);

    const replaceItem = useCallback((updatedItem: TData) => {
        setItems(prev => {
            const key = options.getKey(updatedItem);
            const index = prev.findIndex(item => options.getKey(item) === key);
            if (index !== -1) {
                const copy = [...prev];
                copy[index] = updatedItem;
                return copy;
            }
            return prev;
        });
    }, [options]);

    const sort = useCallback((optionsOrCallback: ITableSort<TData> | CompareFunction<TData>) => {
        setSortState(optionsOrCallback);
        setPage(1);
    }, []);

    const applyFilters = useCallback(() => {
        setFilters(prev => [...prev]);
        setPage(1);
    }, []);

    const applySort = useCallback(() => {
        setSortState((prev: any) => prev);
        setPage(1);
    }, []);

    const applyFilter = useCallback((filter: Filter<TData>): IFilterRef<TData> => {
        setFilters(prev => [...prev, filter]);
        setPage(1);

        return {
            remove: () => {
                setFilters(prev => prev.filter(f => f !== filter));
                setPage(1);
            },
            replace: (newFilter: Filter<TData>) => {
                setFilters(prev => prev.map(f => f === filter ? newFilter : f));
                setPage(1);
            }
        };
    }, []);

    const removeFilters = useCallback(() => {
        setFilters([]);
        setPage(1);
    }, []);

    const hasHeader = useCallback(() => {
        return options.columns.some(col => !!col.title);
    }, [options.columns]);

    return {
        columns: options.columns,
        current,
        loading,
        isAsync,
        isError,
        isReadonly: options.isReadonly === true,
        page,
        pageSize,
        last,
        getKey: options.getKey,
        hasHeader,
        loadPage,
        reloadPage,
        setPageSize,
        add,
        push,
        removeItem,
        replaceItem,
        sort,
        applyFilters,
        applySort,
        applyFilter,
        removeFilters,
    };
}