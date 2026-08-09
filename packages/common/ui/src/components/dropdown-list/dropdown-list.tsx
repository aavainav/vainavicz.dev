import React, { useCallback, useEffect, useState } from "react";

import { CButton } from "../button";
import { CDropdownListContext } from "./context";
import { ICDropdownListItem, INameValue, CDropdownListItem } from "./dropdown-list-item";
import { CDropdownListMenu, CDropdownListMenuPlacement } from "./dropdown-list-menu";

export type CDropdownListType = "button" | "input";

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
    type = "input",
    onSelect 
}: ICDropdownListProps): React.JSX.Element {
    const [state, setState] = useState<ICDropdownListState>({ input: "", isLoading: true, show: false });

    const [allItems, setAllItems] = useState<Array<ICDropdownListItem>>([]);
    //const [filteredItems, setFilteredItems] = useState<Array<ICDropdownListItem>>([]);

    useEffect(() => {
        let isMounted = true;

        fetchAndSortItems(items, sort).then(resolved => {
            if (isMounted) {
                setAllItems(resolved);
                //setFilteredItems(resolved);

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
            input: hasValue ? selectedValue.name : "",
            isLoading: false 
        }));

        return () => {
            isMounted = false;
        };
    }, [items, sort]);

    const onClose = () => {
        setState(prev => ({ ...prev, show: false }));
    };

    const toggleMenu = useCallback(() => {
        setState(prev => ({ ...prev, show: !prev }));
    }, []);

    return (
        <CDropdownListContext.Provider value={{ show: state.show, onClose, onSelect, toggleMenu }}>
            <div id={`${id}-dropdown-list`} className="dropdown">
                <CButton 
                    id={`${id}-dropdown-list__button`}
                    type="button"
                    variant="none"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                    onClick={toggleMenu}
                >
                    {state.input}
                </CButton>
                
                <CDropdownList.Menu placement={menuPlacement}>
                    {allItems.length > 0 ? (
                        allItems.map((item, index) => (
                        <CDropdownListItem
                            id={item.title}
                            item={item}
                            // TODO: have a item unique id to set here?
                            key={index}
                        />
                    ))) : (<small className="text-muted fst-italic">No results found</small>)}
                </CDropdownList.Menu>               
            </div>
        </CDropdownListContext.Provider>
    );
}

CDropdownList.Menu = CDropdownListMenu;