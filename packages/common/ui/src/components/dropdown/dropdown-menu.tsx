import * as React from "react";
import { useEffect, useRef } from "react";
import CDropdownItem, { ICDropdownItem } from "./dropdown-item";

export type CDropdownMenuPlacement = "top" | "right" | "bottom" | "left";

interface ICDropdownMenuProps {
    /** The collection of items to display in the menu. */
    readonly items: Array<ICDropdownItem<any>>;
    /** Designates the placement of the menu in relation to the dropdown button. Defaults to bottom. */
    readonly placement?: CDropdownMenuPlacement;
    /** Indicates whether to show the menu or not. */
    readonly show: boolean;
    /** The on close event handler. */
    readonly onClose: () => void;
}

const CDropdownMenu: React.FC<ICDropdownMenuProps> = ({ items, placement = "bottom", show, onClose }) => {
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
            className={`dropdown-menu ${getMenuPlacementClass(placement)} ${show ? "show" : ""}`}
        >
            {items.map(item => (
                <CDropdownItem
                    id={item.title}
                    item={item}
                    key={item.title}
                />
            ))}
        </ul>
    );
};

export default CDropdownMenu;