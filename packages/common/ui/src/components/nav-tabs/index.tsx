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
    /** The props to pass to the pane component. */
    readonly props?: React.ComponentProps<TComponentType>;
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

        return (
            <div id={id}>
                <ul className={`nav nav-${style}`} role="tablist">
                    {pairs.map((pair, index) => {
                        return (
                            <CTab 
                                key={pair.tab.name}
                                id={pair.tab.name} 
                                title={pair.tab.title}
                                active={activeTabIndex === index}
                                onSelect={() => this.handleTabSelect(index)}
                            />
                        );
                    })}
                </ul>
                <CTabPaneContent>
                    {pairs.map((pair, index) => {
                        return (
                            <CTabPane key={pair.tab.name} active={activeTabIndex === index}>
                                <React.Suspense fallback={<div>Loading...</div>}>
                                    {React.createElement(pair.pane.component as React.ComponentType<any>, {
                                        title: pair.pane.title,
                                        subtitle: pair.pane.subtitle,
                                        ...(pair.pane.props ?? {})
                                    })}
                                </React.Suspense>
                            </CTabPane>
                        );
                    })}
                </CTabPaneContent>
            </div>
        );
    }
}