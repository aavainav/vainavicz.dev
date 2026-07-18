import * as React from "react";

interface ICPageBannerProps {
    /** The content to be displayed within the page. */
    readonly children?: React.ReactNode;
}

export default function CPageBanner({ children }: ICPageBannerProps): React.JSX.Element {
    return (
        <div className="c-page__banner">
            {children}
        </div>
    );
}