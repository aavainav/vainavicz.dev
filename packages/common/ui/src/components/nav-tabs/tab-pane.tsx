import * as React from "react";

interface ICTabPaneProps {
    /** Whether the pane is currently active. Default is false. */
    readonly active?: boolean;
    /** The content to be displayed within the panel. */
    readonly children?: React.ReactNode;
}

interface ICTabPaneState {
}

/** The tab pane component for each tab in the navigation tabs */
export default class CTabPane extends React.Component<ICTabPaneProps, ICTabPaneState> {
    static defaultProps = {
        active: false
    };

    render() {
        const { active, children } = this.props;

        return (
            <div className="c-tab-pane pt-4" hidden={!active} role="tabpanel">
                {children}
            </div>
        );
    }
}