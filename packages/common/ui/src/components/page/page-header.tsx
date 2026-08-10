import * as React from "react";
import { buildClasses } from "../../utils/class-names";

export type PageHeaderBorderVisibility = "hidden" | "visible" | "auto";

export interface ICPageHeaderProps {
    readonly title: string;
    readonly subtitle?: string;
    readonly borderVisibility?: PageHeaderBorderVisibility;
}

export const CPageHeader = ({ title, subtitle, borderVisibility = "auto", children }: React.PropsWithChildren<ICPageHeaderProps>): React.JSX.Element => {
    return (
        <div className={
            buildClasses(
                "c-page__header", 
                "d-flex",
                "align-items-center",
                "justify-content-between",
                "mt-4",
                "mb-4",
                `${borderVisibility === "visible" ? "border-bottom" : ""}`
            )
        }>
            <div>
                {title && (
                    <div className="c-page-header__title">
                        <h2 className="fw-bold text-secondary">{title}</h2>
                    </div>
                )}
                
                {subtitle && (
                    <div className="c-page-header__subtitle">
                        <small className="fst-italic">{subtitle}</small>
                    </div>
                )}
            </div>

            <div className="c-page-header__actions d-flex">
                {children}
            </div>
        </div>
    );
}