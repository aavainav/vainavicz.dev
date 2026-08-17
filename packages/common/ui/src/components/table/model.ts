import { IFilterable } from "../../utils/filterable";

export type TableColumn<TData = any> = ITableActionColumn<TData> | ITableComponentColumn<TData> | ITableValueColumn<TData>;
export type TableColumnAlignment = "center" | "end" | "start";
export type TableColumnColor = "primary" | "secondary" | "success" | "danger" | "warning" | "info" | "light" | "dark" | "muted";
export type TableColumnColorSelector = "hover";
export type TableColumnVisibility = "default" | "hover";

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
    /** Gets the row state for an item in the table for the given item key. */
    getRowState(key: any): ITableRowState;
    /** Indicates if the table has a header; otherwise, false. */
    hasHeader(): boolean;
    /** Handles loading the specified page of items. */
    loadPage(page: number): void;
    /** Reloads the current page. */
    reloadPage(): void;
    /** 
     * Replaces an item in the table based on the item's key; this is useful when wanting to refresh/update a single item without needing to refresh the table. 
     * Note: this is not terribly efficient so it is recommended to do a table reload if multiple items need to be refreshed.
     */
    replaceItem(item: TData): void;    
    /** Sets the page size for the table. */
    setPageSize(size: number): void;
}

/** Defines a table whose data is local to the client. */
export interface IDataTable<TData = any> extends ITable<TData>, IFilterable<TData> {
    /** Occurs when the filter for the table has changed. */
    readonly onFilterChanged: IEvent;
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

/** Tracks state for a table row. */
export interface ITableRowState {
}

export interface ICreateFromDataOptions<TData = any> {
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
    /** 
     * Controls the visual appearance for the action column; the default is auto. 
     * When appearance is 'auto' the column will show a menu when there is a large amount
     * of actions or inline-buttons otherwise.
     */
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

export namespace Table {
    /** Create a table with a given set of items and automatically load the table. */
    export function fromData<TData = any>(options: ICreateFromDataOptions<TData>): IDataTable<TData> {
        const rowState = reactive(new Map<any, ITableRowState>());

        const clicking = new EventEmitter<ITableClickingEvent>();
        const click = new EventEmitter<ITableClickEvent>();
        const filterChanged = new EventEmitter();
        const loaded = new EventEmitter();
        const items: any[] = [];

        let sort: ITableSort<TData> | CompareFunction<TData> | undefined;
        let filters: Filter<TData>[] = [];
        let filtered: TData[] = [];
        let loading = true;

        const applyFiltersAndSort = () => {
            if (!filters.length) {
                table.removeFilters();
                return;
            }
            
            filtered = items;
            filters.forEach(predicate => filtered = filtered.filter(predicate));
            applySort();
            
            updateLastPage();
            table.loadPage(1);

            filterChanged.emit();
        };

        const applySort = () => {
            if (typeof sort === "function") {
                filtered.sort(sort);
                return;
            }

            if (sort) {
                const key = sort.key;
                const direction = sort.direction;
                filtered.sort((lhs, rhs) => {
                    let result = 0;
                    if (lhs[key] === rhs[key]) {
                        result = 0;
                    }
                    else if (lhs[key] === undefined) {
                        result = 1;
                    }
                    else if (rhs[key] === undefined) {
                        result = -1;
                    }
                    else if (lhs[key] < rhs[key]) { 
                        result = -1;
                    }
                    else {
                        result = 1;
                    }
                    
                    return direction === "asc" ? result : -result;
                });
            }
        };

        const columns = [...options.columns];

        if (options.subItems) {
            columns.unshift(createArrowColumn(() => table));
        }

        if (options.orderBy && options.sortDirection) {
            sort = { key: options.orderBy, direction: options.sortDirection };
        }

        const table: Mutable<IDataTable> = reactive<Mutable<IDataTable>>({
            add: newItems => {
                items.push(newItems);

                if (filters.length) {
                    // apply filters to new items
                    filters.forEach(predicate => newItems = newItems.filter(predicate));
                    filtered.push(newItems);
                }

                table.applySort();
            },
            applyFilter: filter => {
                filters.push(filter);
                applyFiltersAndSort();

                return new class implements IFilterRef<any> {
                    private current = filter;

                    remove(): void {
                        filters = filters.filter(f => f !== this.current);
                        applyFiltersAndSort();
                    }

                    replace(filter: Filter<any>): void {
                        for (let i = 0; i < filters.length; i++) {
                            if (filters[i] === this.current) {
                                filters[i] = filter;
                                this.current = filter;
                                applyFiltersAndSort();
                                break;
                            }
                        }
                    }
                };
            },
            applyFilters: applyFiltersAndSort,
            applySort: function () {
                applySort();
                this.reloadPage();
            },
            columns,
            hasSubItems: !!options.subItems,
            isAsync: false,
            isError: false,
            isReadonly: options.isReadonly === true,
            get loading() {
                return loading;
            },
            get onLoaded() {
                return loaded.event;
            },
            get onClicking() {
                return clicking.event;
            },
            get onClick() {
                return click.event;
            },
            get onFilterChanged() {
                return filterChanged.event;
            },
            current: [],
            page: 1,
            pageSize: options.pageSize || defaultPageSize,
            last: 1,
            emitClick: (event, item) => handleEmitClick(clicking, click, event, item, () => {
                if (options.expandOnClick && table.getSubItems(item).length) {
                    const state = table.getRowState(table.getKey(item));
                    state.isExpanded = !state.isExpanded;
                }
            }),
            getKey: options.getKey,
            getRowState: (key: any) => getRowState(rowState, key, !!options.autoExpand),
            getSubItems: item => options.subItems && options.subItems.getSubItems(item) || [],
            getSubItemComponent: (item, subItem) => options.subItems && options.subItems.getComponent(item, subItem),
            hasHeader: function () {
                return hasHeader(this.columns);
            },
            loadPage: function (page: number) {
                if (!this.loading) {
                    this.page = page;
                    this.pending = page;
                    this.current.length = 0;

                    const start = (page - 1) * this.pageSize;
                    const end = start + this.pageSize;

                    this.current.push(...filtered.slice(start, end));
                    this.pending = undefined;
                    loaded.emit();
                }
            },
            push: newItems => {
                items.push(newItems);

                if (filters.length) {
                    // apply filters to new items
                    filters.forEach(predicate => newItems = newItems.filter(predicate));
                    filtered.push(newItems);
                }

                const start = (table.page - 1) * table.pageSize;
                const end = start + table.pageSize;

                if (filtered.length <= end) {
                    table.reloadPage();
                }
            },
            reloadPage: function () {
                this.loadPage(this.page);
            },
            removeFilters: function () {
                const hasFilters = !!filters.length;

                filters = [];
                filtered = [...items];
                applySort();
                updateLastPage();
                table.loadPage(1);

                if (hasFilters) {
                    filterChanged.emit();
                }
            },
            removeItem: key => {
                const remove = (array: TData[]) => {
                    for (let i = 0; i < array.length; i++) {
                        if (table.getKey(array[i]) === key) {
                            array.splice(i, 1);
                            return true;
                        }
                    }

                    return false;
                };

                const result = remove(items);

                if (result && filters.length) {
                    remove(filtered);
                }

                if (result) {
                    table.reloadPage();
                }
                
                return result;
            },
            replaceItem: function (item: any) {
                findAndReplace(this, this.current, item);
                findAndReplace(this, items, item);
                findAndReplace(this, filtered, item);
            },
            setPageSize: function (size: number) {
                this.pageSize = size;
                updateLastPage();
                this.loadPage(this.page);
            },
            sort: function (optionsOrCallback: ITableSort<TData> | CompareFunction<TData>) {
                sort = optionsOrCallback;
                applySort();
                this.reloadPage();
            }
        });

        const updateLastPage = () => table.last = Math.ceil(filtered.length / table.pageSize) || 1;
        
        // allow for items to be loaded asynchronously initially and expect all items to be loaded at once
        const fetch = typeof options.items === "function" ? options.items() : Promise.resolve(options.items);
        fetch.then(result => {
            items.push(...result);
            loading = false;
            applyFiltersAndSort();
        });

        return table;
    }
}