import * as React from "react";

export interface ICPageBannerProps {
}

export const CPageBanner = ({ children }: React.PropsWithChildren<ICPageBannerProps>): React.JSX.Element => {
    return (
        <div className="c-page__banner">
            {children}
        </div>
    );
}