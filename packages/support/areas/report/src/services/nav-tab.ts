
import { ICPane, ICPaneContentProps, ICTab } from "@common/ui/dist/components/nav-tabs";
import { createService, Singleton } from "@shrub/core";

export const INavTabService = createService<INavTabService>("workbench-nav-tab-service");

export interface INavTabService {
    /** Gets the list of tabs for the specified name. If no name is provided it will return all tabs. */
    getTabs: (name?: string) => Iterable<ITabPanePair>;
    /** Registers a tab/pane pair for the provided name. */
    registerTab: (name: string, pair: ITabPanePair) => void;
    /** Registers a list of tab/pane pairs for the provided name. */
    registerTabs: (name: string, pairs: Array<ITabPanePair>) => void;
}

/** An object for pairing a tab with its pane content to display. */
export interface ITabPanePair<TProps extends ICPaneContentProps<any> = ICPaneContentProps<any>> {
    /** The tab details for the Tab/Pane pair. */
    readonly tab: ICTab;
    /** The pane details, which has the component to display when a tab is selected. */
    readonly pane: ICPane<TProps>;
}

/** The nav tab component. */
export interface INavTab {
    /** The unique identifier for the nav tab component. */
    readonly id: string;
    /** A collection of tab/pane pairs where the key is the state the tabs are associated with. */
    readonly tabs: Map<string, Array<ITabPanePair>>;
}

@Singleton
export class NavTabService implements INavTabService {
    private readonly navTab: INavTab;

    // Initialize the workbench nav tab with an empty list of tabs.
    constructor() {
        this.navTab = {
            id: "workbench-nav-tab",
            tabs: new Map<string, Array<ITabPanePair>>()
        };
    }
    
    getTabs(name?: string): Iterable<ITabPanePair> {
        if (!name) {
            return [...this.navTab.tabs.values()].flat();
        }

        const tabs = this.navTab.tabs.get(name);
        if (!tabs) throw new Error(`No tab collection has been registered for the provided name: ${name}.`);

        const defaultTabs = this.navTab.tabs.get("default") ?? []; // Fallback to empty array
        
        return [...defaultTabs, ...tabs];
    }

    registerTab(name: string, pair: ITabPanePair): void {
        this.registerTabs(name, [pair]);
    }

    registerTabs(name: string, pairs: Array<ITabPanePair>): void {
        let tabs = this.navTab.tabs.get(name);
        
        if (tabs) {
            tabs.forEach((tab) => {
                if (tab.tab.name === name) {
                    throw new Error(`A tab/pane pair has already been registered to the name: ${name}`);
                }
            });
        }

        this.navTab.tabs.set(name, pairs);
    }
}