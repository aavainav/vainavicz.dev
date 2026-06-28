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
    /** Triggered when the tab is selected. */
    readonly onSelect?: (event: React.MouseEvent<HTMLButtonElement>) => void;
}

interface ICTabState {
}

export default class CTab extends React.Component<ICTabProps, ICTabState> {
    static defaultProps = {
        active: false,
        disabled: false,
    };

    private handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        if (this.props.disabled) {
            return;
        }

        this.props.onSelect?.(event);
    };

    render() {
        const { id, active, title, icon, disabled } = this.props;

        return (
            <li className="c-tab nav-item">
                <button
                    id={id}
                    className={`nav-link ${active ? 'active' : ''}`}
                    type="button"
                    role="tab"
                    aria-selected={active ? 'true' : 'false'}
                    aria-disabled={disabled ? 'true' : 'false'}
                    disabled={disabled}
                    onClick={this.handleClick}>
                    {icon && <i className={`c-tab__icon bi-${icon}`} />}
                    {title}
                </button>
            </li>
        );
    }
}