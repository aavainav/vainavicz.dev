import React, { useEffect, useState } from "react";

//import { CButton } from "../button";
import { CDropdownListContext } from "./context";
import { ICDropdownListItem, CDropdownListItem } from "./dropdown-list-item";
import { CDropdownListMenu, CDropdownListMenuPlacement } from "./dropdown-list-menu";
import { CFormInput } from "../form-input";

export type ICDropdownListType = "button" | "input";

interface ICDropdownListProps {
    /** The unique identifier used for the dropdown. */
    readonly id: string;
    /** The collection of items for the drop down. */
    readonly items: Array<ICDropdownListItem<any>> | (() => Promise<Array<ICDropdownListItem<any>>>);
    /** Designates the placement of the menu in relation to the dropdown button. Defaults to bottom. */
    readonly menuPlacement?: CDropdownListMenuPlacement;
    /** The select handler for when a menu item is selected. */
    onSelect: (item: ICDropdownListItem<any>) => void;
}

interface ICDropdownListState {
    /** Whether to show the dropdown menu. */
    show: boolean;
}

/** Defines the dropdown component. */
export default function CDropdownList({ id, items, menuPlacement, onSelect }: ICDropdownListProps): React.JSX.Element {
    const [state, setState] = useState<ICDropdownListState>({ show: false });
    const [resolvedItems, setResolvedItems] = useState<Array<ICDropdownListItem<any>>>([]);

    useEffect(() => {
        const resolveItems = async () => {
            if (typeof items === "function") {
                const result = items();

                setResolvedItems(result instanceof Promise ? await result : result);
            } else {
                setResolvedItems(items ?? []);
            }
        };

        resolveItems();
    }, [items]);

    const onClose = () => {
        setState({ show: false });
    };

    const toggleMenu = () => {
        setState({ show: !state.show });
    };

    return (
        <CDropdownListContext.Provider value={{ show: state.show, onClose, onSelect, toggleMenu }}>
            <div id={`${id}-dropdown-list`} className="dropdown">
                <CFormInput
                    id={`${id}-dropdown-list__input`}
                    onChange={() => {}}
                />
                <CDropdownList.Menu placement={menuPlacement}>
                    {resolvedItems.map((item, index) => (
                        <CDropdownListItem
                            id={item.title}
                            item={item}
                            // TODO: have a item unique id to set here?
                            key={index}
                        />
                    ))}
                </CDropdownList.Menu>               
            </div>
        </CDropdownListContext.Provider>
    );
}

CDropdownList.Menu = CDropdownListMenu;