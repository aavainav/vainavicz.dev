import React, { useState } from "react";
import { NavTabsContext } from "./context";

import { CTab } from "./tab";
import { CPane } from "./tab-pane";

export type NavTabStyle = "tabs" | "pills";

export interface ICTab {
    /** A unique name for the tab. */
    readonly name: string;
    /** A title to display for the tab. */
    readonly title: string;
    /** A flag to indicate if the tab should be disabled or not. Default to false. */
    readonly disabled: boolean;
}

export interface ICPane<TProps = ICPaneContentProps<any, any>> {
    /** A title to display for the nav tab. */
    readonly title: string;
    /** A subtitle to display for the nav tab. */
    readonly subtitle: string;
    /** The content to display inside the pane for the nav tab. */
    readonly content: React.LazyExoticComponent<React.ComponentType<TProps>>;
    /** The props to pass to the pane component. */
    readonly props?: TProps;
}

export interface ICPaneContentProps<TModel, TOptions> {
    /** The title for the cpane content. */
    readonly title: string;
    /** The subtitle for the cpane content. */
    readonly subtitle: string;
    /** A function to handle creating the model for the pane content. */
    create: (options: TOptions) => TModel;
}

interface ICNavTabsProps {
    /** The unique identifier for the nav tabs. */
    readonly id: string;
    /** The name of the default tab to display. */
    readonly defaultTab: string;
    /** The style of the navigation tabs. Can be either "tabs" or "pills". */
    readonly style: NavTabStyle;
    /** The collection of tab/pane pairs to display in the nav-tab. */
    readonly pairs: Array<ICNavTabPair>;    
}

interface ICNavTabPair {
    /** The tab part of the nav tabs component. */
    readonly tab: ICTab;
    /** The pane part of the nav tabs component. */
    readonly pane: ICPane<any>;
}

export default function CNavTabs({ id, defaultTab, pairs, style = "tabs" }: ICNavTabsProps): React.JSX.Element {
    const [activeTab, setActiveTab] = useState(defaultTab ?? "");

    return (
        <NavTabsContext.Provider value={{ activeTab, setActiveTab }}>
            <div id={id}>
                <ul className={`nav nav-${style}`}>
                    {pairs.map(pair => (
                        <CNavTabs.Tab 
                            key={pair.tab.name} 
                            id={pair.tab.name} 
                            title={pair.tab.title} 
                        />
                    ))}
                </ul>
                <div className="tab-content">
                    {pairs.map(pair => (
                        <CNavTabs.Pane key={pair.tab.name} id={pair.tab.name}>
                            <React.Suspense fallback={<div>Loading...</div>}>
                                {React.createElement(pair.pane.content, {
                                    title: pair.pane.props.title,
                                    subtitle: pair.pane.props.subtitle,
                                    create: pair.pane.props.create({ name: pair.tab.name })
                                })}
                            </React.Suspense>
                        </CNavTabs.Pane>
                    ))}
                </div>
            </div>
        </NavTabsContext.Provider>
    );
}

CNavTabs.Tab = CTab;
CNavTabs.Pane = CPane;