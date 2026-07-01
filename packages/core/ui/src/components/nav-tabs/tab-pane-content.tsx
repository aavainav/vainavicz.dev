import * as React from "react";

interface ICTabPaneContentProps {
    /** Whether the pane is currently active. Default is false. */
    readonly active?: boolean;
    /** The tab pane to be displayed inside the tab pane content component. */
    readonly children?: React.ReactNode;
}

interface ICTabPaneContentState {
}

/** The tab pane content component for each tab in the navigation tabs */
export default class CTabPaneContent extends React.Component<ICTabPaneContentProps, ICTabPaneContentState> {
    static defaultProps = {
        active: false
    };

    render() {
        const { children } = this.props;

        return (
            <div className="c-tab-pane__content tab-content">
                {children}
            </div>
        );
    }
}