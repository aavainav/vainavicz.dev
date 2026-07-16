import * as React from "react";
import { useEffect, useRef } from "react";

import { useCDropdownContext } from "./dropdown-context";

export type CDropdownMenuPlacement = "top" | "right" | "bottom" | "left";

export interface ICDropdownMenuProps {
    /** The children nodes to display inside of the dropdown component. */
    readonly children: React.ReactNode
    /** Designates the placement of the menu in relation to the dropdown button. Defaults to bottom. */
    readonly placement?: CDropdownMenuPlacement;
}

export const CDropdownMenu = ({ children, placement = "bottom" }: ICDropdownMenuProps): React.JSX.Element => {
    const { show, onClose } = useCDropdownContext();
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
    }, [show, onClose]); // Re-run if 'show' or 'onClose' changes

    const getMenuPlacementClass = (placement: CDropdownMenuPlacement): string => {
        const placements: Record<string, string> = {
            top: "dropdown-menu__top",
            right: "dropdown-menu__right",
            bottom: "dropdown-menu__bottom",
            left: "dropdown-menu__left",
        };

        return `${placements[placement]}`;
    }

    return (
        <ul 
            ref={menuRef} 
            className={`dropdown-menu ${getMenuPlacementClass(placement)} ${show ? "show" : ""} ps-2 pe-2`}
        >
            {children}
        </ul>
    );
};