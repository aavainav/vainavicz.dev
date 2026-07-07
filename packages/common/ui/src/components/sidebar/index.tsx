import * as React from "react";
import CCSidebarItem, { ICSidebarItem } from "./sidebar-item";

interface ICSidebarProps {
    /** The collection of sidebar items to display in the sidebar. */
    readonly items: Array<ICSidebarItem>;
}

interface ICSidebarState {
    /** True if the panel is collapsed. */
    collapsed: boolean;
    /** True if the panel is hidden and not rendered. */
    hidden: boolean;
    /** Ensures the panel is currently collapsed. */
    collapse(): void;
    /** Ensures the panel is currently expanded. */
    expand(): void;
    /** Hides the panel and prevents it from being rendered. */
    hide(): void;
    /** Shows the panel so it can be rendered. */
    show(): void;
    /** Toggles whether or not the panel is collapsed. */
    toggle(): void;
}

/** Defines the sidebar component that can be used to display menus. */
export default class CCSidebar extends React.Component<ICSidebarProps, ICSidebarState> {
    static defaultProps: Partial<ICSidebarProps> = {
        items: []
    };

    state: ICSidebarState = {
        collapsed: false,
        hidden: false,
        collapse: function () {
            this.collapsed = false;
        },
        expand: function () {
            this.collapsed = false;
        },
        hide: function () {
            this.hidden = true;
        },
        show: function () {
            this.hidden = false;
        },
        toggle: function() {
            this.collapsed = !this.collapsed;
        }
    };

    render() {
        const { items } = this.props;

        return (
            <div className="d-flex c-sidebar border-end">
                <div className="c-sidebar-items">
                    {items.map((item, index) => (
                        <CCSidebarItem
                            key={index}
                            item={item}
                        />
                    ))}
                </div>
            </div>
        );
    }
}