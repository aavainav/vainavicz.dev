import { createContext, useContext } from "react";
import { ICDropdownItem } from "./dropdown-list-item";

export interface CDropdownContextType {
    /** An indicator to show the dropdown menu. */
    show: boolean;
    /** The on close event handler. */
    onClose: () => void;
    /** The event handler for when an item has been selected. */
    onSelect: (item: ICDropdownItem<any>) => void;
    /** The event handler for toggling the menu open and close. */
    toggleMenu: () => void;
}

export const CDropdownContext = createContext<CDropdownContextType | undefined>(undefined);

export const useCDropdownContext = () => {
    const context = useContext<CDropdownContextType | undefined>(CDropdownContext);

    if (!context) {
        throw new Error("Dropdown components must be used within <CDropdown>");
    }
    
    return context;
};