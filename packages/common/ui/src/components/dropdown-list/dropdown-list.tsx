import React, { useEffect, useState } from "react";

import { CDropdownListContext } from "./context";
import { ICDropdownListItem, CDropdownListItem } from "./dropdown-list-item";
import { CDropdownListMenu, CDropdownListMenuPlacement } from "./dropdown-list-menu";
import { CFormInput } from "../form-input";
import { CIcon } from "../icon";

export type ICDropdownListType = "button" | "input";

interface ICDropdownListProps {
    /** The unique identifier used for the dropdown. */
    readonly id: string;
    /** The collection of items for the drop down. */
    readonly items: Array<ICDropdownListItem<any>> | (() => Promise<Array<ICDropdownListItem<any>>>);
    /** Designates the placement of the menu in relation to the dropdown button. Defaults to bottom. */
    readonly menuPlacement?: CDropdownListMenuPlacement;
    /** The item that is currently selected from the dropdown list menu. */
    readonly selectedItem?: ICDropdownListItem<any>;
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
    /** Whether to show the dropdown menu. */
    show: boolean;
}

/** Defines the dropdown component. */
export default function CDropdownList({ id, items, menuPlacement, selectedItem, sort = false, onSelect }: ICDropdownListProps): React.JSX.Element {
    const [state, setState] = useState<ICDropdownListState>({ show: false });
    const [resolvedItems, setResolvedItems] = useState<Array<ICDropdownListItem<any>>>([]);

    useEffect(() => {
        const resolveItems = async () => {
            if (typeof items === "function") {
                const result = items();
                const resolvedResult = result instanceof Promise ? await result : result;
                
                setResolvedItems(sort ? resolvedResult.sort((a, b) => a.title.localeCompare(b.title)) : resolvedResult);
            } else {
                setResolvedItems(items ?? []);
            }
        };

        resolveItems();
    }, [items]);

    const filterList = (value: string) => {
        // TODO: This only works if the value is a name/value pair. Look into a stronger typing for this.
        const filteredItems = resolvedItems.filter(item => 
            item.value.value.toLowerCase().includes(value.toLowerCase()));

        setResolvedItems(filteredItems);
    }

    const onClose = () => {
        setState({ show: false });
    };

    const toggleMenu = () => {
        setState(prevState => ({ ...prevState, show: !prevState.show }));
    };

    return (
        <CDropdownListContext.Provider value={{ show: state.show, onClose, onSelect, toggleMenu }}>
            <div id={`${id}-dropdown-list`} className="dropdown">
                <div className="position-relative d-inline-block w-100">                
                    <CFormInput
                        id={id}
                        value={selectedItem?.value}
                        onChange={(value) => filterList(value)}
                        onFocus={() => {
                            if (!state.show) {
                                setState(prevState => ({ ...prevState, show: true }));
                            }
                        }}
                    />
                    <div 
                        className="position-absolute top-50 end-0 translate-middle-y me-3 cursor-poiner"
                        onClick={() => toggleMenu()}>
                        <CIcon icon={state.show ? "chevron-up" : "chevron-down"} size="sm" />
                    </div>
                </div>
                <CDropdownList.Menu placement={menuPlacement}>
                    {resolvedItems.length > 0 ? (
                        resolvedItems.map((item, index) => (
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