
import { ICPane, ICPaneContentProps, ICTab } from "@common/ui/dist/components/nav-tabs";
import { createService, Singleton } from "@shrub/core";

export const INavTabService = createService<INavTabService>("workbench-nav-tab-service");

export interface INavTabService {
    /** Gets a tab/pane pair with the specified name. */
    getTab(name: string): ITabPanePair | undefined;
    /** Gets a filtered list of tabs based on the current report's agency details. */
    getTabs(): Iterable<ITabPanePair>;
    /** Registers a tab/pane pair for the nav tab component. */
    registerTab(name: string, pair: ITabPanePair): void;
}

/** An object for pairing a tab with its pane content to display. */
export interface ITabPanePair {
    /** The tab details for the Tab/Pane pair. */
    readonly tab: ICTab;
    /** The pane details, which has the component to display when a tab is selected. */
    readonly pane: ICPane<ICPaneContentProps<any, any>>;
}

/** The nav tab component. */
export interface INavTab {
    /** The unique identifier for the nav tab component. */
    readonly id: string;
    /** A collection of tab/pane pairs where the key is the name of the tab. */
    readonly tabs: Map<string, ITabPanePair>;
}

@Singleton
export class NavTabService implements INavTabService {
    private readonly navTab: INavTab;

    // Initialize the workbench nav tab with an empty list of tabs.
    constructor() {
        this.navTab = {
            id: "workbench-nav-tab",
            tabs: new Map<string, ITabPanePair>()
        };
    }

    getTab(name: string): ITabPanePair | undefined {
        if (!this.navTab.tabs.has(name)) {
            throw new Error(`A tab/pane pair was not found with the following name: ${name}`);
        }

        return this.navTab.tabs.get(name);
    }
    
    getTabs(): Iterable<ITabPanePair> {
        return this.navTab.tabs.values();
    }

    registerTab(name: string, pair: ITabPanePair): void {
        if (this.navTab.tabs.has(name)) {
            throw new Error(`Duplicate tab being registered with the nav-tab service: ${name}`);
        }

        this.navTab.tabs.set(name, pair);
    }
}