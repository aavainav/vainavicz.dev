import { createContext, useContext } from "react";

interface INavTabsContext {
    /** The name of the active tab. */
    activeTab: string;
    /** The handler for setting the name of the active tab. */
    setActiveTab: (name: string) => void;
}

export const NavTabsContext = createContext<INavTabsContext | undefined>(undefined);

export const useNavTabs = () => {
    const context = useContext(NavTabsContext);

    if (!context) {
        throw new Error("Tabs components must be used within <NavTabs>");
    }

    return context;
};