import React from "react";
import { SideBarItem } from "./sidebar-item";

interface ISidebarProps {
    /** The sidebar children to render inside the sidebar node. */
    readonly children: React.ReactNode;
}

/** Defines the workbench sidebar. */
export default function Sidebar({ children }: ISidebarProps): React.JSX.Element {
    return (
        <div className="sidebar border-end">
            {children}
        </div>
    );
}

Sidebar.Item = SideBarItem;