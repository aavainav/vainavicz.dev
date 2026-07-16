import * as React from "react";
import CButton from "../button";

export interface ICDropdownItem<T> {
    /** An optional icon to display before the name/subtitle for the item.*/
    readonly icon?: string;
    /** The title for the dropdown item. */
    readonly title: string;
    /** An option subtitle to display under the item name. */
    readonly subtitle?: string;
    /** The value to be set for the dropdown item. */
    readonly value: T;
}

interface ICDropdownItemProps {
    /** The unique identifier for the item. */
    readonly id: string;
    /** The dropdown item model. */
    readonly item: ICDropdownItem<any>;
    /** The button on click handler. */
    onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
}

export default function CDropdownItem({ id, item, onClick }: ICDropdownItemProps): React.JSX.Element {
    return (
        <li id={id} className="c-dropdown-item">
            <CButton 
                id={`dropdown-button__item-${id.toLowerCase()}`}
                icon={item.icon}
                type="button"
                variant="none"
                size="md"
                text={item.title}
                subtext={item.subtitle}
                data-bs-toggle="dropdown"
                aria-expanded="false"
                onClick={onClick}
            />
        </li>
    );
}