import React from "react";
import { SideBarItem } from "./sidebar-item";

interface ISidebarProps {
}

/** Defines the workbench sidebar. */
export default function Sidebar({ children }: React.PropsWithChildren<ISidebarProps>): React.JSX.Element {
    return (
        <div className="sidebar border-end">
            {children}
        </div>
    );
}

Sidebar.Item = SideBarItem;