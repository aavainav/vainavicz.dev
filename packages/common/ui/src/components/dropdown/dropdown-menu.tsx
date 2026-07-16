import * as React from "react";
import { useEffect, useRef } from "react";
import CDropdownItem, { ICDropdownItem } from "./dropdown-item";

interface ICDropdownMenuProps {
    readonly items: Array<ICDropdownItem<any>>;
    readonly show: boolean;
    readonly onClose: () => void;
}

const CDropdownMenu: React.FC<ICDropdownMenuProps> = ({ items, show, onClose }) => {
    const menuRef = useRef<HTMLUListElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            // Check if the click is outside the menu
            if (
                show &&
                menuRef.current &&
                !menuRef.current.contains(event.target as Node)
            ) {
                onClose();
            }
        };

        // Bind the event listener
        document.addEventListener("mousedown", handleClickOutside);

        // Clean up the event listener on unmount
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [show, onClose]); // Re-run if 'show' or 'onClose' changes

    return (
        <ul 
            ref={menuRef} 
            className={`dropdown-menu ${show ? "show" : ""}`}
        >
            {items.map(item => (
                <CDropdownItem
                    id={item.name}
                    item={item}
                    key={item.name}
                />
            ))}
        </ul>
    );
};

export default CDropdownMenu;