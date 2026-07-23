import React from "react";

import { CPage } from "@common/ui/dist/components/page";
import { CPageContent } from "@common/ui/dist/components/page/page-content";
import { CPageHeader } from "@common/ui/dist/components/page/page-header";

export default function OklahomaTab(): React.JSX.Element {
    return (
        <CPage>
            <CPageHeader title="Oklahoma" subtitle="PASS PROPS THROUGH" />
            <CPageContent>
            </CPageContent>
        </CPage>
    );
}