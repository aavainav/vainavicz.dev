import * as React from "react";

export type PageHeaderBorderVisibility = "hidden" | "visible" | "auto";

export interface ICPageHeaderProps {
    readonly title: string;
    readonly subtitle?: string;
    readonly borderVisibility?: PageHeaderBorderVisibility;
}

export const CPageHeader = ({ title, subtitle, borderVisibility = "auto", children }: React.PropsWithChildren<ICPageHeaderProps>): React.JSX.Element => {
    const childrenArray = children ? React.Children.toArray(children) : [];

    if (subtitle) {
        childrenArray.unshift(<div key="page-header-subtitle" className="c-page__header__subtitle"><h5>{subtitle}</h5></div>);
    }

    if (title) {
        childrenArray.unshift(<div key="page-header-title" className="c-page__header__title"><h2>{title}</h2></div>);
    }

    return (
        <div className={`c-page__header ${borderVisibility === "visible" ? "border" : ""}`}>
            {childrenArray}
        </div>
    );
}