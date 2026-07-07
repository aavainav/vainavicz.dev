import * as React from "react";
import { NavLink } from "react-router";

interface ICSidebarItemProps {
    /** The collection of sidebar items to display in the sidebar. */
    readonly item: ICSidebarItem;
}

interface ICSidebarItemState {
}

/** Represents an item in the sidebar. */
export interface ICSidebarItem {
    /** An optional bootstrap icon for the sidebar item. */
    readonly icon?: string;
    /** An optional label to display for the sidebar link. */
    readonly label?: string;
    /** Route to navigate to when the item is clicked. */
    readonly path: string;
}

/** Defines the sidebar item component used to display a menu item. */
export default class CCSidebarItem extends React.Component<ICSidebarItemProps, ICSidebarItemState> {
    render() {
        const { item } = this.props;

        return (
            <div className="c-sidebar-item">
                {item.icon && (<i className={`bi ${item.icon}`} />)} 
                <NavLink className="c-sidebar-item-link" to={item.path}>{item.label && (item.label)}</NavLink>
            </div>
        );
    }
}