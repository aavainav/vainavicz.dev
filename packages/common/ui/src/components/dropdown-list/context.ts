import { createContext, useContext } from "react";
import { ICDropdownListItem } from "./dropdown-list-item";

export interface CDropdownListContextType {
    /** An indicator to show the dropdown menu. */
    show: boolean;
    /** The on close event handler. */
    onClose: () => void;
    /** The event handler for when an item has been selected. */
    onSelect: (item: ICDropdownListItem<any>) => void;
    /** The event handler for toggling the menu open and close. */
    toggleMenu: () => void;
}

export const CDropdownListContext = createContext<CDropdownListContextType | undefined>(undefined);

export const useCDropdownListContext = () => {
    const context = useContext<CDropdownListContextType | undefined>(CDropdownListContext);

    if (!context) {
        throw new Error("Dropdown components must be used within <CDropdownList>");
    }
    
    return context;
};