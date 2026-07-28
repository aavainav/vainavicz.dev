import * as React from "react";
import { NavLink } from "react-router";

import { CIcon } from "../icon";

export interface ICDropdownItem {
    /** An optional icon to display before the name/subtitle for the item.*/
    readonly icon?: string;
    /** The label for the dropdown item. */
    readonly label: string;
    /** The dropdown item route path. */
    readonly path: string;
}

export interface ICDropdownItemProps {
    /** The unique identifier for the item. */
    readonly id: string;
    /** The dropdown item model. */
    readonly item: ICDropdownItem;
}

export const CDropdownItem = ({ id, item }: ICDropdownItemProps): React.JSX.Element => {
    return (
        <li id={id.toLowerCase()} className="c-dropdown-item w-100">
            <NavLink
                id={id}
                className={`c-dropdown-item__link btn w-100`}
                to={item.path}>
                <div className="d-flex align-items-center">
                    {item.icon && <div className="ps-2 pt-2 pe-4 pb-2"><CIcon icon={item.icon}></CIcon></div>}
                    <div className="d-flex flex-column align-items-start">
                        <span className="fw-bold">{item.label}</span>
                    </div>
                </div>
            </NavLink>
        </li>
    );
};