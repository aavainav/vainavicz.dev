import * as React from "react";

interface ICTabProps {
    /** The unique identifier for the tab component. */
    readonly id: string;
    /** Whether the tab is currently active. Default is false. */
    readonly active?: boolean;
    /** The title of the tab. */
    readonly title: string;
    /** The icon for the tab. Optional. */
    readonly icon?: string;
    /** Whether the tab is disabled. Default is false. */
    readonly disabled?: boolean;
}

interface ICTabState {
}

export default class CTab extends React.Component<ICTabProps, ICTabState> {
    static defaultProps = {
        active: false,
        disabled: false,
    };

    render() {
        const { id } = this.props;

        return (
            <li className="c-tab nav-item">
                <button id={id} className="nav-link" type="button" role="tab" aria-selected="true">
                    {this.props.icon && <i className={`c-tab__icon ${this.props.icon}`} />}
                    {this.props.title}
                </button>
            </li>
        );
    }
}