import React, { useEffect, useMemo, useRef, useState } from "react";

import { CFormInput } from "../form-input";
import { CIcon } from "../icon";
import { IFormInputComponent } from "../form-input/form-input";
import { CDropdownListContext } from "./context";
import { ICDropdownListItem, INameValue, CDropdownListItem } from "./dropdown-list-item";
import { CDropdownListMenu, CDropdownListMenuPlacement } from "./dropdown-list-menu";

export type CDropdownListType = "select";

const defaultMaxVisibleItems = 50;

interface ICDropdownListProps {
    /** The unique identifier used for the dropdown. */
    readonly id: string;
    /** An indicator that the input is invalid; default to false. */
    readonly invalid?: boolean;
    /** The collection of items for the drop down. */
    readonly items: Array<ICDropdownListItem> | (() => Promise<Array<ICDropdownListItem>>);
    /** The maximum number of matching items to render at once; default to 50. */
    readonly maxVisibleItems?: number;
    /** Designates the placement of the menu in relation to the dropdown button. Defaults to bottom. */
    readonly menuPlacement?: CDropdownListMenuPlacement;
    /** An indicator that a search box should be shown to filter items by title/subtitle; default to false. Recommended for large item lists. */
    readonly searchable?: boolean;
    /** The value of the selected item. */
    readonly selectedValue: INameValue<any>;
    /**
     * An optional indicator if the list of items should be sorted.
     * Note: The items will be sorted by the dropdown list item title.
     * Default to false.
     * */
    readonly sort?: boolean;
    readonly type?: CDropdownListType;
    /** The select handler for when a menu item is selected. */
    onSelect: (selectedValue: INameValue<any>) => void;
}

interface ICDropdownListState {
    /** The value of the selected item. */
    readonly selectedValue: INameValue<any>;
    /** An indicator that the dropdown list is fetching (loading) items for the drop down. */
    isLoading: boolean;
    /** Whether to show the dropdown menu. */
    show: boolean;
}

async function fetchAndSortItems(
    items: Array<ICDropdownListItem> | (() => Promise<Array<ICDropdownListItem>>),
    sort: boolean
): Promise<Array<ICDropdownListItem>> {
    let rawItems: Array<ICDropdownListItem>;

    if (typeof items === "function") {
        const result = items();
        rawItems = result instanceof Promise ? await result : result;
    } else {
        rawItems = items ?? [];
    }

    const safeItems = Array.isArray(rawItems) ? rawItems : [];
    
    return sort 
        ? [...safeItems].sort((a, b) => a.title.localeCompare(b.title))
        : safeItems;
}

/** Defines the dropdown component. */
export default function CDropdownList({
    id,
    invalid = false,
    items,
    maxVisibleItems = defaultMaxVisibleItems,
    menuPlacement,
    searchable = false,
    selectedValue,
    sort = false,
    type = "select",
    onSelect
}: ICDropdownListProps): React.JSX.Element {
    const [state, setState] = useState<ICDropdownListState>({ selectedValue: selectedValue, isLoading: true, show: false });

    const [allItems, setAllItems] = useState<Array<ICDropdownListItem>>([]);
    const [searchTerm, setSearchTerm] = useState<string>("");

    const searchInputRef = useRef<IFormInputComponent>(null);

    useEffect(() => {
        setState(prev => ({ ...prev, selectedValue: selectedValue }));
    }, [selectedValue]);

    useEffect(() => {
        let isMounted = true;

        setState(prev => ({ ...prev, isLoading: true }));

        fetchAndSortItems(items, sort).then(resolved => {
            if (isMounted) {
                setAllItems(resolved);
                setState(prev => ({ ...prev, isLoading: false }));
            }
        }).catch(error => {
            if (isMounted) {
                setState(prev => ({ ...prev, isLoading: false }));
            }
        });

        return () => {
            isMounted = false;
        };
    }, [items, sort]);

    useEffect(() => {
        if (state.show) {
            searchInputRef.current?.focus();
        }
    }, [state.show]);

    const filteredItems = useMemo(() => {
        const query = searchTerm.trim().toLowerCase();

        if (!searchable || !query) {
            return allItems;
        }

        return allItems.filter(item =>
            item.title.toLowerCase().includes(query) || item.subtitle?.toLowerCase().includes(query));
    }, [allItems, searchable, searchTerm]);

    const visibleItems = useMemo(() => filteredItems.slice(0, maxVisibleItems), [filteredItems, maxVisibleItems]);

    const onClose = () => setState(prev => ({ ...prev, show: false }));
    const toggleMenu = () => setState(prev => ({ ...prev, show: !prev.show }));

    return (
        <CDropdownListContext.Provider value={{ show: state.show, onClose: () => { setSearchTerm(""); onClose(); }, onSelect, toggleMenu }}>
            <div id={`${id}-dropdown-list`} className="dropdown">
                <button
                    id={id}
                    type="button"
                    className="form-control form-input c-dropdown-list__toggle d-flex align-items-center justify-content-between"
                    data-bs-toggle="dropdown"
                    aria-expanded={state.show}
                    onClick={toggleMenu}
                >
                    <span>{selectedValue?.name || "Select..."}</span>
                    <CIcon icon={state.show ? "chevron-up" : "chevron-down"} size="sm" />
                </button>

                <CDropdownList.Menu placement={menuPlacement}>
                    {searchable && (
                        <div className="c-dropdown-list-menu__search px-1 pb-1">
                            <CFormInput
                                ref={searchInputRef}
                                id={`${id}-dropdown-list__search`}
                                autocomplete="off"
                                disabled={state.isLoading}
                                placeholder="Search..."
                                value={searchTerm}
                                onChange={(value) => setSearchTerm(value)}
                            />
                        </div>
                    )}
                    {state.isLoading ? (
                        <small className="text-muted fst-italic">Loading...</small>
                    ) : visibleItems.length > 0 ? (
                        visibleItems.map((item, index) => (
                        <CDropdownListItem
                            id={item.title}
                            item={item}
                            // TODO: have a item unique id to set here?
                            key={index}
                        />
                    ))) : (<small className="text-muted fst-italic">No results found</small>)}
                    {!state.isLoading && filteredItems.length > visibleItems.length && (
                        <small className="text-muted fst-italic px-2">
                            Showing {visibleItems.length} of {filteredItems.length} &mdash; refine your search to see more.
                        </small>
                    )}
                </CDropdownList.Menu>
            </div>
        </CDropdownListContext.Provider>
    );
}

CDropdownList.Menu = CDropdownListMenu;