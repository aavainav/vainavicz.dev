import React, { useCallback, useEffect, useState } from "react";

import { CDropdownListContext } from "./context";
import { ICDropdownListItem, INameValue, CDropdownListItem } from "./dropdown-list-item";
import { CDropdownListMenu, CDropdownListMenuPlacement } from "./dropdown-list-menu";
import { CFormInput } from "../form-input";
import { CIcon } from "../icon";
import { CSpinner } from "../spinner";

export type ICDropdownListType = "button" | "input";

interface ICDropdownListProps {
    /** The unique identifier used for the dropdown. */
    readonly id: string;
    /** An indicator that the input is invalid. Default to false. */
    readonly invalid?: boolean;
    /** The collection of items for the drop down. */
    readonly items: Array<ICDropdownListItem> | (() => Promise<Array<ICDropdownListItem>>);
    /** Designates the placement of the menu in relation to the dropdown button. Defaults to bottom. */
    readonly menuPlacement?: CDropdownListMenuPlacement;
    /** The value of the selected item. Note: This will require you to pass in a property with an empty value. */
    readonly selectedValue: INameValue;
    /**
     * An optional indicator if the list of items should be sorted. 
     * Note: The items will be sorted by the dropdown list item title.
     * Default to false. 
     * */
    readonly sort?: boolean;
    /** The select handler for when a menu item is selected. */
    onSelect: (selectedValue: INameValue) => void;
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
    menuPlacement, 
    selectedValue, 
    sort = false, 
    onSelect 
}: ICDropdownListProps): React.JSX.Element {
    const [state, setState] = useState<ICDropdownListState>({ input: "", isLoading: true, show: false });

    const [allItems, setAllItems] = useState<Array<ICDropdownListItem>>([]);
    const [filteredItems, setFilteredItems] = useState<Array<ICDropdownListItem>>([]);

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
        
        const hasValue = Boolean(selectedValue?.name || selectedValue?.value);
        setState(prev => ({ 
            ...prev, 
            input: hasValue ? `${selectedValue.value} - ${selectedValue.name}` : "",
            isLoading: false 
        }));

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

    const onLostFocus = (selectedItem?: ICDropdownListItem) => {
        if (selectedItem === undefined) return;

        // Check for name/value pair or string, skip over boolean values
        const query = typeof selectedItem.value === "object" 
            ? selectedItem.value.value :
                typeof selectedItem.value === "string" 
                ? selectedItem.value 
                    : "";

        if (query === "") return;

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
            onSelect(foundValue.value);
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
                        autocomplete="off"
                        disabled={state.isLoading}
                        invalid={invalid}
                        value={state.input}
                        onBlur={() => onLostFocus()}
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