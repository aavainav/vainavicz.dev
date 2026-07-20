import React from "react";

import { CForm } from "@common/ui/dist/components/form";
import { CFormInput } from "@common/ui/dist/components/form-input";
import { CPage } from "@common/ui/dist/components/page";
import { CPageContent } from "@common/ui/dist/components/page/page-content";
import { CPageHeader } from "@common/ui/dist/components/page/page-header";

/* interface IQueueProps {
    readonly title?: string;
    readonly subtitle?: string;
    readonly currentReport: ReportModel;
} */

export default function Queue(): React.JSX.Element {
    return (
        <CPage>
            <CPageHeader title="Queue" subtitle="Queue" />
            <CPageContent>
                <CForm>
                    <CFormInput id="formId" label="Report Identifier" />
                </CForm>
            </CPageContent>
        </CPage>
    );
}