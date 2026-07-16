import { createContext, useContext } from "react";
import { ICDropdownItem } from "./dropdown-item";

export interface CDropdownContextType {
    show: boolean;
    onClose: () => void;
    onSelect: (item: ICDropdownItem<any>) => void;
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