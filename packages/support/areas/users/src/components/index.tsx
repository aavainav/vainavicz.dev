import React from "react";

import { CForm } from "@common/ui/dist/components/form";
import { CPage } from "@common/ui/dist/components/page";
import { CPageContent } from "@common/ui/dist/components/page/page-content";
import { CPageHeader } from "@common/ui/dist/components/page/page-header";

/* interface IUserProps {
    readonly title?: string;
    readonly subtitle?: string;
    readonly currentReport: ReportModel;
} */

export default function User(): React.JSX.Element {
    return (
        <CPage>
            <CPageHeader title="User" subtitle="Subtitle" />
            <CPageContent>
                <CForm>
                </CForm>
            </CPageContent>
        </CPage>
    );
}