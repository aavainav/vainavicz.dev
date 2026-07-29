import React, { useCallback, useEffect, useState } from "react";

import { CDropdownListContext } from "./context";
import { ICDropdownListItem, CDropdownListItem } from "./dropdown-list-item";
import { CDropdownListMenu, CDropdownListMenuPlacement } from "./dropdown-list-menu";
import { CFormInput } from "../form-input";
import { CIcon } from "../icon";
import { CSpinner } from "../spinner";

export type ICDropdownListType = "button" | "input";

interface ICDropdownListProps {
    /** The unique identifier used for the dropdown. */
    readonly id: string;
    /** The collection of items for the drop down. */
    readonly items: Array<ICDropdownListItem<any>> | (() => Promise<Array<ICDropdownListItem<any>>>);
    /** Designates the placement of the menu in relation to the dropdown button. Defaults to bottom. */
    readonly menuPlacement?: CDropdownListMenuPlacement;
    /**
     * An optional indicator if the list of items should be sorted. 
     * Note: The items will be sorted by the dropdown list item title.
     * Default to false. 
     * */
    readonly sort?: boolean;
    /** The select handler for when a menu item is selected. */
    onSelect: (item: ICDropdownListItem<any>) => void;
}

interface ICDropdownListState {
    /** The input used to filter the dropdown list. */
    input: string;
    /** An indicator that the dropdown list is fetching (loading) items for the drop down. */
    isLoading: boolean;
    /** Whether to show the dropdown menu. */
    show: boolean;
}

async function fetchAndSortItems(
    items: Array<ICDropdownListItem<any>> | (() => Promise<Array<ICDropdownListItem<any>>>),
    sort: boolean
): Promise<Array<ICDropdownListItem<any>>> {
    let rawItems: Array<ICDropdownListItem<any>>;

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
export default function CDropdownList({ id, items, menuPlacement, sort = false, onSelect }: ICDropdownListProps): React.JSX.Element {
    const [state, setState] = useState<ICDropdownListState>({ input: "", isLoading: true, show: false });

    const [allItems, setAllItems] = useState<Array<ICDropdownListItem<any>>>([]);
    const [filteredItems, setFilteredItems] = useState<Array<ICDropdownListItem<any>>>([]);

    useEffect(() => {
        let isMounted = true;

        fetchAndSortItems(items, sort).then(resolved => {
            if (isMounted) {
                setAllItems(resolved);
                setFilteredItems(resolved);

                setState(prev => ({ ...prev, isLoading: false }));
            }
        }).catch(error => {
            if (isMounted) {
                setState(prev => ({ ...prev, isLoading: false }));
            }
        });

        setState(prev => ({ ...prev, isLoading: false }));

        return () => {
            isMounted = false;
        };
    }, [items, sort]);

    const filterList = (value: string) => {
        setState(prev => ({ ...prev, input: value }));

        if (!value.trim()) {
            setFilteredItems(allItems);
            return;
        }

        const query = value.toLowerCase();
        const matches = allItems.filter(item => {
            const itemValue = typeof item.value === "object" && item.value !== null 
                ? (item.value.value || item.value.name || "") 
                : String(item.value);
            
            return item.title.toLowerCase().includes(query) || itemValue.toLowerCase().includes(query);
        });

        setFilteredItems(matches);
    };

    const onClose = () => {
        setState(prev => ({ ...prev, show: false }));
    };

    const onLostFocus = (value: string) => {
        const query = value.toLowerCase();
        const foundValue = allItems.find(item => {
            const valStr = typeof item.value === "object" && item.value !== null 
                ? String(item.value.value || "").toLowerCase() 
                : String(item.value).toLowerCase();
            const nameStr = typeof item.value === "object" && item.value !== null 
                ? String(item.value.name || "").toLowerCase() 
                : "";

            return valStr === query || nameStr === query || item.title.toLowerCase() === query;
        });

        if (foundValue) {
            onSelect(foundValue);
            const displayTitle = typeof foundValue.value === "object" && foundValue.value !== null && foundValue.value.value && foundValue.value.name
                ? `${foundValue.value.value} - ${foundValue.value.name}`
                : foundValue.title;
            setState(prev => ({ ...prev, input: displayTitle }));
        }

        onClose();
    };

    const toggleMenu = useCallback(() => {
        setState(prev => ({ ...prev, show: !prev }));
    }, []);

    return (
        <CDropdownListContext.Provider value={{ show: state.show, onClose, onSelect, toggleMenu }}>
            <div id={`${id}-dropdown-list`} className="dropdown">
                <div className="position-relative d-inline-block w-100">                
                    <CFormInput
                        id={id}
                        disabled={state.isLoading}
                        value={state.input}
                        onBlur={(event) => onLostFocus(event.target.value)}
                        onChange={(value) => filterList(value)}
                        onFocus={() => {
                            if (!state.show) {
                                setState(prevState => ({ ...prevState, show: true }));
                            }
                        }}
                    />
                    <div 
                        className="position-absolute top-50 end-0 translate-middle-y me-3"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => {
                            if (!state.isLoading) toggleMenu();
                        }}
                    >
                        {state.isLoading ? (
                            <CSpinner size="sm" variant="secondary" />
                        ) : (
                            <CIcon icon={state.show ? "chevron-up" : "chevron-down"} size="sm" />
                        )}
                    </div>
                </div>
                <CDropdownList.Menu placement={menuPlacement}>
                    {filteredItems.length > 0 ? (
                        filteredItems.map((item, index) => (
                        <CDropdownListItem
                            id={item.title}
                            item={item}
                            // TODO: have a item unique id to set here?
                            key={index}
                        />
                    ))) : (<small className="text-muted fst-italic">No agencies found</small>)}
                </CDropdownList.Menu>               
            </div>
        </CDropdownListContext.Provider>
    );
}

CDropdownList.Menu = CDropdownListMenu;