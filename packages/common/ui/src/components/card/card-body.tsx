import * as React from "react";

export interface ICCardBodyProps {
    /** The title to be displayed in the card body. */
    readonly title?: string;
    /** The subtitle to be displayed in the card body. */
    readonly subtitle?: string;
}

export const CCardBody = ({ title, subtitle, children }: React.PropsWithChildren<ICCardBodyProps>): React.JSX.Element => {
    return (
        <div className="c-card__body card-body">
            {title && <h5 className="c-card__title card-title">{title}</h5>}
            {subtitle && <p className="c-card__subtitle card-subtitle">{subtitle}</p>}
            {children}
        </div>
    );
}