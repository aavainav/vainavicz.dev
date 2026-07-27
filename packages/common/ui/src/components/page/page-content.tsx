import * as React from "react";

export interface ICPageContentProps {
}

export const CPageContent = ({ children }: React.PropsWithChildren<ICPageContentProps>): React.JSX.Element => {
    return (
        <div className="c-page__content">
            {children}
        </div>
    );
}