import * as React from "react";

export type PageHeaderBorderVisibility = "hidden" | "visible" | "auto";

interface ICPageHeaderProps {
    readonly title?: string;
    readonly subtitle?: string;
    readonly borderVisibility?: PageHeaderBorderVisibility;
    /** The content to be displayed within the page. */
    readonly children?: React.ReactNode;
}

interface ICPageHeaderState {
}

export default class CPageHeader extends React.Component<ICPageHeaderProps, ICPageHeaderState> {
    static defaultProps: Partial<ICPageHeaderProps> = {
        borderVisibility: "auto",
    };

    render() {
        const { title, subtitle, children } = this.props;
        const childrenArray = this.props.children ? React.Children.toArray(children) : [];

        if (title) {
            childrenArray.push(<div key="page-header-title" className="c-page__header__title"><h2>{title}</h2></div>);
        }

        if (subtitle) {
            childrenArray.push(<div key="page-header-subtitle" className="c-page__header__subtitle"><h5>{subtitle}</h5></div>);
        }

        return (
            <div className="c-page__header">
                {childrenArray}
            </div>
        );
    }
}