import { createContext, useContext } from "react";

interface INavTabsContext {
    /** The name of the active tab. */
    activeTab: string;
    /** The handler for setting the name of the active tab. */
    setActiveTab: (name: string) => void;
}

export const CNavTabsContext = createContext<INavTabsContext | undefined>(undefined);

export const useCNavTabs = () => {
    const context = useContext(CNavTabsContext);

    if (!context) {
        throw new Error("Tabs components must be used within <CNavTabs>");
    }

    return context;
};