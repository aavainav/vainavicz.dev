import * as React from "react";
import { useCDropdownListContext } from "./context";

export interface ICDropdownListItem {
    /** Determines if the item should be disabled. Default to false. */
    readonly disabled?: boolean;
    /** An optional icon to display before the name/subtitle for the item.*/
    readonly icon?: string;
    /** The title for the dropdown item. */
    readonly title: string;
    /** An option subtitle to display under the item name. */
    readonly subtitle?: string;
    /** The value to be set for the dropdown item. */
    readonly value: INameValue;
}

export interface ICDropdownListItemProps {
    /** The unique identifier for the item. */
    readonly id: string;
    /** The dropdown item model. */
    readonly item: ICDropdownListItem;
}

export interface INameValue<TValue = any> {
    readonly name: string;
    readonly value: TValue;
}

export const CDropdownListItem = ({ id, item }: ICDropdownListItemProps): React.JSX.Element => {
    const context = useCDropdownListContext();

    const onClick = (event: React.MouseEvent<HTMLButtonElement>): void => {
        event.preventDefault();
        
        context.onSelect(item.value);
        // TODO: making this configurable?
        // close the menu after selecting an item.
        context.onClose();
    }

    return (
        <li id={id.toLowerCase()} className="c-dropdown-list-item w-100">
            {/* Can I refactor the CButton to handle full width? */}
            <button
                id={id}
                className={`c-dropdown-list-item__button btn ${item.disabled ? "disabled" : ""} w-100`}
                onClick={(event) => onClick(event)}
                disabled={item.disabled}>
                <div className="d-flex align-items-center">
                    {item.icon && <div className="ps-2 pt-2 pe-4 pb-2"><i className={`bi ${item.icon}`}></i></div>}
                    <div className="d-flex flex-column align-items-start">
                        <span className="fw-bold text-secondary">{item.title}</span>
                        {item.subtitle && <small className="text-muted">{item.subtitle}</small>}
                    </div>
                </div>
            </button>
        </li>
    );
};