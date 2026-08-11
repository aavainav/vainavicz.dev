import React from "react";

import { CPage } from "@common/ui/dist/components/page";
import { CPageContent } from "@common/ui/dist/components/page/page-content";
import { CPageHeader } from "@common/ui/dist/components/page/page-header";

export default function IllinoisTab(): React.JSX.Element {
    return (
        <CPage>
            <CPageHeader title="Illinois" subtitle="This tab is for Illinois related report information." />
            <CPageContent>
            </CPageContent>
        </CPage>
    );
}