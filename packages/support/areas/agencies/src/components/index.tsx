import React from "react";

import { CForm } from "@common/ui/dist/components/form";
import { CPage } from "@common/ui/dist/components/page";
import { CPageContent } from "@common/ui/dist/components/page/page-content";
import { CPageHeader } from "@common/ui/dist/components/page/page-header";

/* interface IAgencyProps {
} */

export default function Agency(): React.JSX.Element {
    return (
        <CPage>
            <CPageHeader title="Agency" subtitle="Subtitle" />
            <CPageContent>
                <CForm>
                    
                </CForm>
            </CPageContent>
        </CPage>
    );
}