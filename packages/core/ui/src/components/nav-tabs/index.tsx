import * as React from "react";
import CPanel from "./panel";
import CTab from "./tab";

export { CPanel, CTab };

export type NavTabStyle = "tabs" | "pills";

interface ICNavTabsProps {
    /** The style of the navigation tabs. Can be either "tabs" or "pills". */
    readonly style: NavTabStyle;
    /** Child tab components to display. */
    readonly children?: React.ReactNode;
}

interface ICNavTabsState {
    /** The index of the currently active tab. */
    readonly activeTabIndex: number;
}

export default class CNavTabs extends React.Component<ICNavTabsProps, ICNavTabsState> {
    constructor(props: ICNavTabsProps) {
        super(props);

        this.state = {
            activeTabIndex: 0
        };
    }

    render() {
        const children = this.props.children ? React.Children.toArray(this.props.children) : [];

        const tabs = children.filter((child) => React.isValidElement(child) && child.type === CTab);
        const panels = children.filter((child) => React.isValidElement(child) && child.type === CPanel);

        return (
            <ul className={`nav nav-${this.props.style}`} role="tablist">
                {React.Children.map(tabs, (tab) => tab)}
                {React.Children.map(panels, (panel) => panel)}
            </ul>
        );
    }
}