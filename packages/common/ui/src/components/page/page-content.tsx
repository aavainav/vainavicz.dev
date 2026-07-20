import * as React from "react";

export interface ICPageContentProps {
    /** The content to be displayed within the page. */
    readonly children?: React.ReactNode;
}

export const CPageContent = ({ children }: ICPageContentProps): React.JSX.Element => {
    return (
        <div className="c-page__content">
            {children}
        </div>
    );
}