import React, { useState } from "react";

import CButton from "../button";
import { ICDropdownItem } from "./dropdown-item";
import CDropdownMenu, { CDropdownMenuPlacement } from "./dropdown-menu";
import CFormInput from "../form-input";

export type ICDropdownType = "button" | "input";

interface ICDropdownProps {
    /** The unique identifier used for the dropdown. */
    readonly id: string;
    /** The collection of items for the drop down. */
    readonly items: Array<ICDropdownItem<any>>;
    /** Designates the placement of the menu in relation to the dropdown button. Defaults to bottom. */
    readonly menuPlacement?: CDropdownMenuPlacement;
    /** The item that is currently selected from the dropdown menu. */
    readonly selectedItem: ICDropdownItem<any>;
    /** An optional text to display. */
    readonly text?: string;
    /** The type of dropdown the component represents. */
    readonly type: ICDropdownType;
}

interface ICDropdownState {
    /** Whether to show the dropdown menu. */
    show: boolean;
}

/** Defines the dropdown component. */
export default function CDropdown({ id, items, menuPlacement, selectedItem, type }: ICDropdownProps): React.JSX.Element {
    const [state, setState] = useState<ICDropdownState>({ show: false });

    const handleClose = () => {
        setState({ show: false });
    };

    const toggleMenu = () => {
        setState({ show: !state.show });
    };

    return (
        <div id={`${id}-search-input-dropdown`} className="dropdown">
            {type === "button" ? 
                <CButton 
                    id={`${id}-search-input-dropdown__button`}
                    type="button"
                    variant="none"
                    size="md"
                    text={selectedItem.title}
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                    onClick={toggleMenu}
                /> : 
                <CFormInput
                    id={`${id}-search-input-dropdown__input`}
                    onFocus={toggleMenu}
                />
            }
            <CDropdownMenu 
                items={items}
                placement={menuPlacement} 
                show={state.show} 
                onClose={handleClose} 
            />
        </div>
    );
}