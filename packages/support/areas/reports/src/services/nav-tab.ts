
import { IFormInstance } from "@api/ethos";
import { createService, Singleton } from "@shrub/core";

import { ICPane, ICPaneContentProps, ICTab } from "@common/ui/dist/components/nav-tab";

import { Mutable } from "../utils/mutable";

export interface IPaneResolutionContext {
    /** The state abbreviation from the route. */
    readonly stateAbbreviation: string;
    /** The report identifier from the route. */
    readonly uniqueIdentifier: string;
}

export const INavTabService = createService<INavTabService>("area-report-nav-tab-service");

export interface INavTabService {
    /** The currently loaded report in the nav tab. */
    readonly currentReport: IFormInstance;
    /** Gets the list of tabs for the specified name. If no name is provided it will return all tabs. */
    getTabs: (name?: string) => Array<ITabPanePair>;
    /** Registers a report into the nav tab to use to display data. */
    registerReport: (report: IFormInstance) => Promise<void>;
    /** Registers a tab/pane pair for the provided name. */
    registerTab: (name: string, pair: ITabPanePair) => void;
    /** Registers a list of tab/pane pairs for the provided name. */
    registerTabs: (name: string, pairs: Array<ITabPanePair>) => void;
    /** Resolves the pane props for each registered tab using the supplied context. */
    resolveTabs: (context: IPaneResolutionContext) => Promise<Array<ITabPanePair>>;
}

/** An object for pairing a tab with its pane content to display. */
export interface ITabPanePair<TProps extends ICPaneContentProps<any> = ICPaneContentProps<any>> {
    /** The tab details for the Tab/Pane pair. */
    readonly tab: ICTab;
    /** The pane details, which has the component to display when a tab is selected. */
    readonly pane: IResolvablePane<TProps>;
}

export interface IResolvablePane<TProps extends ICPaneContentProps<any> = ICPaneContentProps<any>> extends ICPane<TProps> {
    /** Resolves the final props for the pane from the current route context. */
    readonly resolveProps?: (context: IPaneResolutionContext) => Promise<TProps> | TProps;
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
    private readonly _currentReport: IFormInstance;
    private readonly navTab: INavTab;

    // Initialize the reports nav tab with an empty collection of tabs.
    constructor() {
        this.navTab = {
            id: "reports-nav-tab",
            tabs: new Map<string, Array<ITabPanePair>>()
        };
    }

    get currentReport(): IFormInstance {
        return this._currentReport;
    }
    
    getTabs(name?: string): Array<ITabPanePair> {
        if (!name) {
            return [...this.navTab.tabs.values()].flat();
        }

        const tabs = this.navTab.tabs.get(name);
        if (!tabs) throw new Error(`No tab collection has been registered for the provided name: ${name}.`);

        const defaultTabs = this.navTab.tabs.get("default") ?? [];
        
        return [...defaultTabs, ...tabs];
    }

    async registerReport(report: IFormInstance): Promise<void> {
        (<Mutable<IFormInstance>>this._currentReport) = report;
    }

    async resolveTabs(context: IPaneResolutionContext): Promise<Array<ITabPanePair>> {
        const tabs = this.getTabs(context.stateAbbreviation);

        return Promise.all(tabs.map(async (tab) => {
            const resolvedProps = tab.pane.resolveProps
                ? await tab.pane.resolveProps(context)
                : tab.pane.props;

            return {
                ...tab,
                pane: {
                    ...tab.pane,
                    props: resolvedProps
                }
            };
        }));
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