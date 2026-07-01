import * as React from "react";
import CTab from "./tab";
import CTabPane from "./tab-pane";
import CTabPaneContent from "./tab-pane-content";

export type NavTabStyle = "tabs" | "pills";

interface ICNavTabsProps {
    /** The unique identifier for the nav tabs. */
    readonly id: string;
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

interface ICTab {
    /** A unique name for the tab. */
    readonly name: string;
    /** A title to display for the tab. */
    readonly title: string;
    /** A flag to indicate if the tab should be disabled or not. Default to false. */
    readonly disabled: boolean;
}

interface ICPane<TComponentType extends React.ComponentType<any>> {
    /** A title to display for the nav tab. */
    readonly title: string;
    /** A subtitle to display for the nav tab. */
    readonly subtitle: string;
    /** The component to display inside the pane for the nav tab. */
    readonly component: React.LazyExoticComponent<TComponentType>;
}

interface ICNavTabsState {
    /** The index of the currently active tab. */
    readonly activeTabIndex: number;
}

export default class CNavTabs extends React.Component<ICNavTabsProps, ICNavTabsState> {
    state: ICNavTabsState = {
        activeTabIndex: 0
    };

    private handleTabSelect = (index: number) => {
        this.setState({ activeTabIndex: index });
    };

    render() {
        const { id, style, pairs } = this.props;
        const { activeTabIndex } = this.state;

        const tabs = pairs.map((pair) => pair.tab);
        const panes = pairs.map((pair) => pair.pane);

        return (
            <ul id={id} className={`nav nav-${style}`} role="tablist">
                {tabs.map((tab, index) => {
                    return (
                        <CTab 
                            key={index}
                            id={tab.name} 
                            title={tab.title} 
                            onSelect={() => this.handleTabSelect(index)}
                        />
                    );
                })}
                <CTabPaneContent>
                    {panes.map((pane, index) => {
                        return (
                            <CTabPane key={index} active={activeTabIndex === index}>
                                <React.Suspense fallback={<div>Loading...</div>}>
                                    {React.createElement(pane.component as React.ComponentType<any>, {
                                        title: pane.title,
                                        subtitle: pane.subtitle
                                    })}
                                </React.Suspense>
                            </CTabPane>
                        );
                    })}
                </CTabPaneContent>
            </ul>
        );
    }
}