import * as React from "react";
import { useEffect, useRef } from "react";

import { useCDropdownListContext } from "./context";

export type CDropdownListMenuPlacement = "top" | "right" | "bottom" | "left";

export interface ICDropdownListMenuProps {
    /** Designates the placement of the menu in relation to the dropdown list input. Defaults to bottom. */
    readonly placement?: CDropdownListMenuPlacement;
}

export const CDropdownListMenu = ({ children, placement = "bottom" }: React.PropsWithChildren<ICDropdownListMenuProps>): React.JSX.Element => {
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
            {children}
        </ul>
    );
};