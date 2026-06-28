import * as React from "react";

interface ICPanelProps {
    /** Whether the panel is currently active. Default is false. */
    readonly active?: boolean;
    /** The content to be displayed within the panel. */
    readonly children?: React.ReactNode;
}

interface ICPanelState {
}

/** The panel component for each tab in the navigation tabs */
export default class CPanel extends React.Component<ICPanelProps, ICPanelState> {
    static defaultProps = {
        active: false
    };

    render() {
        const { active, children } = this.props;

        return (
            <div className="c-panel" hidden={!active}>
                <div className="c-panel__content pt-4">
                    {children}
                </div>
            </div>
        );
    }
}