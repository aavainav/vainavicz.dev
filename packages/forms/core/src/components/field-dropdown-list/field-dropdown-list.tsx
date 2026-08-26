import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { buildClasses } from "@common/ui/dist/utils/class-names";
import { Filter, IFilterable, IFilterRef } from "@common/ui/dist/utils/filterable";
import FFieldDropdown, { IDropdownController, Placement, State } from "../field-dropdown/field-dropdown";
import FFieldInput, { IAsyncCallback, IFieldInputComponent } from "../field-input/field-input";
import FListGroup from "../list-group/list-group";
import FListGroupCheckbox from "../list-group-checkbox/list-group-checkbox";

export type DropdownListSearchPredicate = (item: IDropdownListItem, text: string) => boolean;

export interface IDropdownListItem {
    readonly key: string;
    readonly value: string;
    readonly description?: string;
}

export interface IDropdownListSelection {
    readonly areAllItemsSelected: boolean;
    readonly current: string | string[] | undefined;
}

export interface IDropdownListInfo {
    /** True if the dropdown list does not contain any items. */
    readonly empty: boolean;
}

/** Provides a title to display based on the current state of the items in the list. */
export interface IDropdownListTitleProvider {
    all?: string | (() => string);
    none?: string | ((info: IDropdownListInfo) => string);
    multiple?: string | ((items: IDropdownListItem[]) => string);
    single?: string | ((item: IDropdownListItem) => string);
}

/** Represents a filterable target whose filter will be applied whenever the selection in the dropdown list has changed. */
export interface IDropdownListFilterTarget<TData> {
    readonly target: IFilterable<TData>;
    readonly filter: (selection: IDropdownListSelection, data: TData) => boolean;
}

interface IDropdownListItemWithState extends IDropdownListItem {
    isChecked: boolean;
    isHidden: boolean;
}

interface IFFieldDropdownListProps {
    readonly all?: boolean;
    readonly allLabel?: string;
    readonly autoClose?: boolean;
    readonly disabled?: boolean;
    readonly disableSearch?: boolean;
    readonly filterFor?: IDropdownListFilterTarget<any>;
    readonly multiple?: boolean;
    readonly invalid?: boolean;
    readonly valid?: boolean;
    readonly placeholder?: string;
    readonly selection?: string[] | string;
    readonly maxHeight?: number;
    readonly menuPlacement?: Placement;
    readonly items: string[] | IDropdownListItem[] | (() => Promise<string[]>) | (() => Promise<IDropdownListItem[]>);
    readonly titleProvider?: IDropdownListTitleProvider | (() => Promise<IDropdownListTitleProvider>);
    readonly search?: DropdownListSearchPredicate;
    readonly showCheckAll?: boolean;
    onUpdateAll?: (allChecked: boolean) => void;
    onUpdateSelection?: (selection: string | string[] | undefined) => void;
}

const defaultTitleProvider: IDropdownListTitleProvider = {
    all: "All Items",
    multiple: items => `${items.length} Items`,
    single: item => item.value
};

function toItemWithState(item: string | IDropdownListItem, selection: string[] | string | undefined, all: boolean): IDropdownListItemWithState {
    const hasSelection = Array.isArray(selection) ? !!selection.length : !!selection;
    const resolved = typeof item === "string" ? { key: item, value: item } : item;

    return {
        ...resolved,
        isHidden: false,
        // if no selection is provided and all is true, check the item; otherwise, see if it is currently selected
        isChecked: (!hasSelection && all) || (Array.isArray(selection) ? selection.includes(resolved.key) : selection === resolved.key)
    };
}

function defaultSearch(item: IDropdownListItemWithState, input: string): boolean {
    return item.value.toLocaleLowerCase().startsWith(input.toLocaleLowerCase());
}

function resolveTitle(value: string | ((...args: any[]) => string) | undefined, ...args: any[]): string {
    return !value ? "" : typeof value === "function" ? value(...args) : value;
}

export default function FFieldDropdownList({
    all = false,
    allLabel,
    autoClose = true,
    disabled = false,
    disableSearch = false,
    filterFor,
    multiple = false,
    invalid = false,
    valid = false,
    placeholder,
    selection,
    maxHeight = 300,
    menuPlacement = "bottom-start",
    items,
    titleProvider,
    search,
    showCheckAll = false,
    onUpdateAll,
    onUpdateSelection
}: IFFieldDropdownListProps): React.JSX.Element {
    if (Array.isArray(selection) && !multiple) {
        throw new Error("multiple must be true if selection is an array.");
    }

    const [loadedItems, setLoadedItems] = useState<IDropdownListItemWithState[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isMenuTop, setIsMenuTop] = useState(false);
    const [isFilterApplied, setIsFilterApplied] = useState(false);
    const [currentTitleProvider, setCurrentTitleProvider] = useState<IDropdownListTitleProvider>(defaultTitleProvider);

    const dropdownControllerRef = useRef<IDropdownController | undefined>(undefined);
    const filterRef = useRef<IFilterRef<any> | undefined>(undefined);
    const inputRef = useRef<IFieldInputComponent>(null);
    const listRef = useRef<HTMLDivElement>(null);

    const load = useCallback((): void => {
        setIsLoading(true);

        const loadItems = () => Array.isArray(items) ? Promise.resolve(items) : items();
        const loadTitleProvider = async (): Promise<IDropdownListTitleProvider> => {
            const provider = await (typeof titleProvider === "function" ? titleProvider() : Promise.resolve(titleProvider));

            return {
                all: provider?.all || defaultTitleProvider.all,
                none: provider?.none || defaultTitleProvider.none,
                multiple: provider?.multiple || defaultTitleProvider.multiple,
                single: provider?.single || defaultTitleProvider.single
            };
        };

        Promise.all([loadItems(), loadTitleProvider()]).then(([loaded, provider]) => {
            setCurrentTitleProvider(provider);
            setLoadedItems(loaded.map(item => toItemWithState(item, selection, all)));
        }).finally(() => setIsLoading(false));
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
        load();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // remove any filter applied to the filter target when unmounting or when the target itself changes
    useEffect(() => {
        return () => {
            filterRef.current?.remove();
            filterRef.current = undefined;
        };
    }, [filterFor]);

    const showCheckAllControl = showCheckAll && multiple;
    const checkedItems = useMemo(() => loadedItems.filter(item => item.isChecked), [loadedItems]);
    const simple = useMemo(() => loadedItems.every(item => !item.description), [loadedItems]);
    const filteredItems = isFilterApplied ? loadedItems.filter(item => !item.isHidden) : loadedItems;
    const allChecked = checkedItems.length > 0 && checkedItems.length === loadedItems.length;
    const allIndeterminate = checkedItems.length > 0 && checkedItems.length < loadedItems.length;

    const { title, isTitlePlaceholder } = useMemo(() => {
        if (!checkedItems.length) {
            const info: IDropdownListInfo = { empty: !loadedItems.length };
            const noneTitle = resolveTitle(currentTitleProvider.none, info);

            return noneTitle ? { title: noneTitle, isTitlePlaceholder: false } : { title: placeholder || "", isTitlePlaceholder: true };
        }

        if (checkedItems.length === 1) {
            return { title: resolveTitle(currentTitleProvider.single, checkedItems[0]), isTitlePlaceholder: false };
        }

        if (checkedItems.length < loadedItems.length) {
            return { title: resolveTitle(currentTitleProvider.multiple, checkedItems), isTitlePlaceholder: false };
        }

        return { title: resolveTitle(currentTitleProvider.all), isTitlePlaceholder: false };
    }, [checkedItems, loadedItems.length, currentTitleProvider, placeholder]);

    const applySelectionFilter = useCallback((selectionState: IDropdownListSelection): void => {
        if (!filterFor) {
            return;
        }

        if (selectionState.areAllItemsSelected) {
            filterRef.current?.remove();
            filterRef.current = undefined;
            return;
        }

        const predicate: Filter<any> = (data) => filterFor.filter(selectionState, data);

        if (filterRef.current) {
            filterRef.current.replace(predicate);
        }
        else {
            filterRef.current = filterFor.target.applyFilter(predicate);
        }
    }, [filterFor]);

    const applySelectionChange = useCallback((updatedItems: IDropdownListItemWithState[]): void => {
        const checked = updatedItems.filter(item => item.isChecked);
        const keys = checked.map(item => item.key);
        const currentSelection = multiple ? keys : (keys.length > 0 ? keys[0] : undefined);

        if (showCheckAllControl) {
            onUpdateAll?.(checked.length === updatedItems.length);
        }

        if (!multiple && autoClose) {
            dropdownControllerRef.current?.hideMenu();
        }

        applySelectionFilter({ areAllItemsSelected: checked.length === updatedItems.length, current: currentSelection });
        onUpdateSelection?.(currentSelection);
    }, [multiple, showCheckAllControl, autoClose, onUpdateAll, onUpdateSelection, applySelectionFilter]);

    const toggleItem = useCallback((key: string, checked: boolean): void => {
        const updated = loadedItems.map(item => {
            if (item.key === key) {
                return { ...item, isChecked: checked };
            }

            // for single-select, uncheck every other item
            return multiple ? item : { ...item, isChecked: false };
        });

        setLoadedItems(updated);
        applySelectionChange(updated);
    }, [loadedItems, multiple, applySelectionChange]);

    const toggleAll = useCallback((checked: boolean): void => {
        const updated = loadedItems.map(item => ({ ...item, isChecked: checked }));
        setLoadedItems(updated);
        applySelectionChange(updated);
    }, [loadedItems, applySelectionChange]);

    const clearFilter = useCallback((): void => {
        if (!isFilterApplied) {
            return;
        }

        setLoadedItems(current => current.map(item => ({ ...item, isHidden: false })));
        setIsFilterApplied(false);
    }, [isFilterApplied]);

    const applySearch = useCallback((text: string): void => {
        if (!text) {
            clearFilter();
            return;
        }

        const predicate = search || defaultSearch;
        setLoadedItems(current => current.map(item => ({ ...item, isHidden: !predicate(item, text) })));
        setIsFilterApplied(true);
    }, [search, clearFilter]);

    const searchCallback: IAsyncCallback = useMemo(() => ({
        minChars: 1,
        input: (value) => {
            applySearch(value);
            return Promise.resolve(true);
        }
    }), [applySearch]);

    const handleDropdownInitialized = useCallback((controller: IDropdownController): void => {
        dropdownControllerRef.current = controller;
    }, []);

    const handleMenuUpdated = useCallback((state: State): void => {
        setIsMenuTop(state.placement.startsWith("top"));
    }, []);

    const handleMenuShown = useCallback((): void => {
        // auto-focus the search box if it is visible; also invoked when the popperjs menu is first updated because
        // the input does not properly get focus on the show event when the menu is first being rendered
        requestAnimationFrame(() => inputRef.current?.focus());

        const listHeight = listRef.current?.clientHeight ?? 0;
        let scrollTo: HTMLElement | undefined;

        for (const item of checkedItems) {
            const el = document.getElementById(item.key);
            if (el && el.offsetTop > listHeight && (!scrollTo || scrollTo.offsetTop > el.offsetTop)) {
                scrollTo = el;
            }
        }

        scrollTo?.scrollIntoView(true);
    }, [checkedItems]);

    const showSearchTop = !disableSearch && !isMenuTop;
    const showSearchBottom = !disableSearch && isMenuTop;

    return (
        <FFieldDropdown
            className={buildClasses("dropdown-list form-select", invalid ? "is-invalid" : "", valid ? "is-valid" : "")}
            menuPadding="none"
            menuWidth="stretch"
            buttonStyle="default"
            buttonVariant="none"
            buttonClass={buildClasses("dropdown-list-btn", invalid ? "is-invalid" : "", valid ? "is-valid" : "")}
            disabled={disabled}
            title={title}
            menuPlacement={menuPlacement}
            onInitialized={handleDropdownInitialized}
            onHide={clearFilter}
            onMenu={handleMenuUpdated}
            onMenuFirstUpdate={handleMenuShown}
            onShow={handleMenuShown}
            renderTitle={(currentTitle) => (
                currentTitle ? <span className={isTitlePlaceholder ? "dropdown-list-placeholder" : ""}>{currentTitle}</span> : <span>&nbsp;</span>
            )}
            renderMenu={() => (
                isLoading ? (
                    <div>Loading...</div>
                ) : (
                    <div>
                        {showSearchTop && (
                            <>
                                <FFieldInput ref={inputRef} className="dropdown-list-search" async={searchCallback} onClear={clearFilter} />
                                <div className="dropdown-divider m-0" />
                            </>
                        )}

                        <div ref={listRef} className="dropdown-list-item-container">
                            <div style={{ maxHeight: `${maxHeight}px` }} className="dropdown-list-item-container-inner">
                                <FListGroup borderless={simple} flush={!simple}>
                                    {showCheckAllControl && (
                                        <FListGroupCheckbox id="__all" indeterminate={allIndeterminate} checked={allChecked} onChange={toggleAll}>
                                            <strong>{allLabel || "All Items"}</strong>
                                        </FListGroupCheckbox>
                                    )}
                                    {filteredItems.map(item => (
                                        <FListGroupCheckbox key={item.key} id={item.key} label={item.value} checked={item.isChecked} onChange={(checked) => toggleItem(item.key, checked)} />
                                    ))}
                                </FListGroup>
                            </div>
                        </div>

                        {showSearchBottom && (
                            <>
                                <div className="dropdown-divider m-0" />
                                <FFieldInput ref={inputRef} className="dropdown-list-search" async={searchCallback} onClear={clearFilter} />
                            </>
                        )}
                    </div>
                )
            )}
        />
    );
}
