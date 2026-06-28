import * as React from "react";
import CTab from "./tab";

export type NavTabStyle = "tabs" | "pills";

interface ICNavTabsProps {
    /** The unique identifier for the nav tabs. */
    readonly id: string;
    /** The style of the navigation tabs. Can be either "tabs" or "pills". */
    readonly style: NavTabStyle;
    /** The index of the currently active tab. */
    readonly activeTabIndex?: number;
    /** Child tab components to display. */
    readonly children?: React.ReactNode;
    /** Triggered when a tab is selected. */
    readonly onTabSelect?: (index: number) => void;
}

interface ICNavTabsState {
    /** The index of the currently active tab. */
    readonly activeTabIndex: number;
}

export default class CNavTabs extends React.Component<ICNavTabsProps, ICNavTabsState> {
    static defaultState: Partial<ICNavTabsState> = {
        activeTabIndex: 0
    };

    constructor(props: ICNavTabsProps) {
        super(props);

        this.state = {
            activeTabIndex: props.activeTabIndex ?? 0,
        };
    }

    private handleTabSelect = (index: number) => {
        this.setState({ activeTabIndex: index });
        this.props.onTabSelect?.(index);
    };

    render() {
        const { id, style, children } = this.props;
        const { activeTabIndex } = this.state;

        const childrenArray = this.props.children ? React.Children.toArray(children) : [];
        childrenArray.map((child) => {
            if (!React.isValidElement(child) || child.type !== CTab) {
                console.warn("A valid child of type <CTab> must be defined under the <CNavTabs> component.")
            }
        })

        return (
            <ul id={id} className={`nav nav-${style}`} role="tablist">
                {React.Children.map(children, (child, index) => {
                    if (!React.isValidElement(child) || child.type !== CTab) {
                        return child;
                    }

                    return React.cloneElement(child as React.ReactElement<any>, {
                        active: index === activeTabIndex,
                        onSelect: () => this.handleTabSelect(index),
                    });
                })}
            </ul>
        );
    }
}