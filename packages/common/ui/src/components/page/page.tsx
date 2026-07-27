import * as React from "react";

import { CPageBanner }from "./page-banner";
import { CPageContent } from "./page-content";
import { CPageHeader }from "./page-header";

interface ICPageProps {
}

export default function CPage({ children }: React.PropsWithChildren<ICPageProps>): React.JSX.Element {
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