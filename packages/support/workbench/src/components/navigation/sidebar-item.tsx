import React from "react";
import { NavLink } from "react-router";

import { CTooltip } from "@common/ui/dist/components/tooltip";

export interface ISidebarItemProps {
    /** The sidebar item. */
    readonly item: ISidebarItem;
}

/** Represents an item in the sidebar. */
export interface ISidebarItem {
    /** An bootstrap icon for the sidebar item. */
    readonly icon: string;
    /** A label to display for the sidebar link. */
    readonly label: string;
    /** Route to navigate to when the item is clicked. */
    readonly path: string;
}

/** Defines an item of the workbench sidebar. */
export const SideBarItem = ({ item }: ISidebarItemProps): React.JSX.Element => {
    return (
        <CTooltip text={item.label} placement="right">
            <NavLink className="sidebar-item__link" to={item.path}>
                {/* TODO: handle different font sizes for the icons? */}
                {<i className={`bi bi-${item.icon} fs-4`} />}
            </NavLink>
        </CTooltip>
    );
}