import React, { useState } from "react";
import { CNavTabsContext } from "./context";

import { CSpinner } from "../spinner";
import { CTab } from "./tab";
import { CPane } from "./tab-pane";

export type NavTabStyle = "tabs" | "pills";

/** Defines the error levels. */
export enum ErrorLevel {
    /** Informational or helpful messages and tips. */
    info = "info",
    /** A warning message that does not block the user. */
    warning = "warning",
    /** An error that prevents user action or submission. */
    error = "error",
    /** TODO: Do I need this level? */
    critical = "critical"
}

export interface ICTabError {
    /** The title for the error. */
    readonly title: string;
    /** The message for the error. */
    readonly message: string;
    /** The error level. */
    readonly errorLevel: ErrorLevel;
}

export interface ICTab {
    /** A unique name for the tab. */
    readonly name: string;
    /** A title to display for the tab. */
    readonly title: string;
    /** A flag to indicate if the tab should be disabled or not. Default to false. */
    readonly disabled: boolean;
}

export interface ICPane<TProps extends ICPaneContentProps<any>> {
    /** The content to display inside the pane for the nav tab. */
    readonly content: React.LazyExoticComponent<React.ComponentType<TProps>>;
    /** The props to pass to the pane component. */
    readonly props?: TProps;
}

// TODO: This seems specific to the workbench, look into ways to make this more generic.
export interface ICPaneContentProps<TModel> {
    /** An indication whether the prop resolution was a success or not. */
    readonly success: boolean;
    /** The model instance required by the pane component. */
    readonly model: TModel;
    /** If any issue occurred during the pane model resolution, return the errors to the pane to display. */
    readonly errors?: Array<ICTabError>;
}

interface ICNavTabProps {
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
    readonly pane: ICPane<ICPaneContentProps<any>>;
}

export default function CNavTab({ id, defaultTab, pairs, style = "tabs" }: ICNavTabProps): React.JSX.Element {
    const [activeTab, setActiveTab] = useState(defaultTab ?? "");

    return (
        <CNavTabsContext.Provider value={{ activeTab, setActiveTab }}>
            <div id={id}>
                <ul className={`nav nav-${style}`}>
                    {pairs.map(pair => (
                        <CNavTab.Tab 
                            key={pair.tab.name} 
                            id={pair.tab.name} 
                            title={pair.tab.title} 
                            disabled={pair.tab.disabled}
                        />
                    ))}
                </ul>
                <div className="tab-content">
                    {pairs.map(pair => (
                        <CNavTab.Pane key={pair.tab.name} id={pair.tab.name}>
                            <React.Suspense fallback={<CSpinner variant="secondary" />}>
                                {React.createElement(pair.pane.content, pair.pane.props)}
                            </React.Suspense>
                        </CNavTab.Pane>
                    ))}
                </div>
            </div>
        </CNavTabsContext.Provider>
    );
}

CNavTab.Tab = CTab;
CNavTab.Pane = CPane;