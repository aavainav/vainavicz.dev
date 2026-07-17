import * as React from "react";
import { useNavTabs } from "./context";

export interface ICPaneProps {
    /** The unique identifier for the tab component. */
    readonly id: string; 
    /** The children nodes to display inside the pane. */
    readonly children: React.ReactNode;
}

export const CPane = ({ id, children }: ICPaneProps): React.JSX.Element => {
    const { activeTab } = useNavTabs();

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