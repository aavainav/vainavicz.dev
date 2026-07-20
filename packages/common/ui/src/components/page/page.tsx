import * as React from "react";

import { CPageBanner }from "./page-banner";
import { CPageContent } from "./page-content";
import { CPageHeader }from "./page-header";

interface ICPageProps {
    /** The content to be displayed within the page. */
    readonly children?: React.ReactNode;
}

export default function CPage({ children }: ICPageProps): React.JSX.Element {
    return (
        <div className="c-page">
            <div className="c-page__inner">
                {children}
            </div>
        </div>
    );
}

CPage.Banner = CPageBanner;
CPage.Content = CPageContent
CPage.Header = CPageHeader;