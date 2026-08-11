import React from "react";

import { CPage } from "@common/ui/dist/components/page";
import { CPageContent } from "@common/ui/dist/components/page/page-content";
import { CPageHeader } from "@common/ui/dist/components/page/page-header";

export default function FloridaTab(): React.JSX.Element {
    return (
        <CPage>
            <CPageHeader title="Florida" subtitle="This tab is for Florida related report information." />
            <CPageContent>
            </CPageContent>
        </CPage>
    );
}