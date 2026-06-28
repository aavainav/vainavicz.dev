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
        let { title, subtitle, children } = this.props;

        if (title) {
            children = (
                <div className="c-page__header__title">
                    {title}
                </div>
            );
        }

        if (subtitle) {
            children = (
                <div className="c-page__header__subtitle">
                    {subtitle}
                </div>
            );
        }

        return (
            <div className="c-page__header">
                {children}
            </div>
        );
    }
}