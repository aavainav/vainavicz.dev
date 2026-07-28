import React, { useEffect, useState } from "react";

import { CButton } from "../button";
import { CDropdownContext } from "./context";
import { ICDropdownItem, CDropdownItem } from "./dropdown-list-item";
import { CDropdownMenu, CDropdownMenuPlacement } from "./dropdown-list-menu";

export type ICDropdownType = "button" | "input";

interface ICDropdownProps {
    /** The unique identifier used for the dropdown. */
    readonly id: string;
    /** The collection of items for the drop down. */
    readonly items: Array<ICDropdownItem<any>> | (() => Promise<Array<ICDropdownItem<any>>>);
    /** Designates the placement of the menu in relation to the dropdown button. Defaults to bottom. */
    readonly menuPlacement?: CDropdownMenuPlacement;
    /** The select handler for when a menu item is selected. */
    onSelect: (item: ICDropdownItem<any>) => void;
}

interface ICDropdownState {
    /** Whether to show the dropdown menu. */
    show: boolean;
}

/** Defines the dropdown component. */
export default function CDropdown({ id, items, menuPlacement, onSelect }: ICDropdownProps): React.JSX.Element {
    const [state, setState] = useState<ICDropdownState>({ show: false });
    const [resolvedItems, setResolvedItems] = useState<Array<ICDropdownItem<any>>>([]);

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
        <CDropdownContext.Provider value={{ show: state.show, onClose, onSelect, toggleMenu }}>
            <div id={`${id}-dropdown`} className="dropdown">
                <CButton 
                    id={`${id}-dropdown__button`}
                    type="button"
                    variant="none"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                    onClick={toggleMenu}>

                {/* TODO: make this a dropdown component with a input field. */}
                </CButton>
                <CDropdown.Menu placement={menuPlacement}>
                    {resolvedItems.map((item, index) => (
                        <CDropdownItem
                            id={item.title}
                            item={item}
                            // TODO: have a item unique id to set here?
                            key={index}
                        />
                    ))}
                </CDropdown.Menu>               
            </div>
        </CDropdownContext.Provider>
    );
}

CDropdown.Menu = CDropdownMenu;