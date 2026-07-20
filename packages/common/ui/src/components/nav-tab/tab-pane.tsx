import * as React from "react";
import { useCNavTabs } from "./context";

export interface ICPaneProps {
    /** The unique identifier for the tab component. */
    readonly id: string; 
    /** The children nodes to display inside the pane. */
    readonly children: React.ReactNode;
}

export const CPane = ({ id, children }: ICPaneProps): React.JSX.Element => {
    const { activeTab } = useCNavTabs();

    // TODO: Show a message saying no active tab content to display?
    if (activeTab !== id) {
        return (
            <div></div>
        );
    }

    return (
        <div className="tab-pane active">
            {children}
        </div>
    );
}