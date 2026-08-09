import * as React from "react";
import { useEffect, useRef } from "react";

import { useCDropdownListContext } from "./context";

export type CDropdownListMenuPlacement = "top" | "right" | "bottom" | "left";

export interface ICDropdownListMenuProps {
    /** Designates the placement of the menu in relation to the dropdown list input. Defaults to bottom. */
    readonly placement?: CDropdownListMenuPlacement;
    /** An indicator that the drop down menu is seachable. Default to false. */
    readonly searchable?: boolean;
}

export const CDropdownListMenu = ({ children, placement = "bottom", searchable = false }: React.PropsWithChildren<ICDropdownListMenuProps>): React.JSX.Element => {
    const { show, onClose } = useCDropdownListContext();
    const menuRef = useRef<HTMLUListElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                show &&
                menuRef.current &&
                !menuRef.current.contains(event.target as Node)
            ) {
                onClose();
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [show, onClose]);

    /* const filterList = (value: string) => {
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
    }; */

    const getMenuPlacementClass = (placement: CDropdownListMenuPlacement): string => {
        const placements: Record<string, string> = {
            top: "c-dropdown-list-menu__top",
            right: "c-dropdown-list-menu__right",
            bottom: "c-dropdown-list-menu__bottom",
            left: "c-dropdown-list-menu__left",
        };

        return `${placements[placement]}`;
    }

    return (
        <ul 
            ref={menuRef}
            // Note: the class name needs to stay as 'dropdown-menu' since it uses bootstrap for styling.
            className={`dropdown-menu c-dropdown-list-menu ${getMenuPlacementClass(placement)} ${show ? "show" : ""} ps-2 pe-2`}
        >
            {/* {searchable &&
                <div className="position-relative d-inline-block w-100">                
                    <CFormInput
                        id={id}
                        autocomplete="off"
                        disabled={state.isLoading}
                        invalid={invalid}
                        value={state.input}
                        onChange={(value) => filterList(value)}
                    />
                </div>
            } */}
            {children}
        </ul>
    );
};