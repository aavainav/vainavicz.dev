import React from "react";
import { ReportModel } from "@support/workbench";

import CForm from "@common/ui/dist/components/form";
import CFormInput from "@common/ui/dist/components/form-input";
import CPage from "@common/ui/dist/components/page";
import CPageContent from "@common/ui/dist/components/page/page-content";
import CPageHeader from "@common/ui/dist/components/page/page-header";

interface IAgencyProps {
    readonly title?: string;
    readonly subtitle?: string;
    readonly currentReport: ReportModel;
}

export default function Agency({ title, subtitle, currentReport }: IAgencyProps): React.JSX.Element {
    console.log(currentReport);
    return (
        <CPage>
            <CPageHeader title={title} subtitle={subtitle} />
            <CPageContent>
                <CForm>
                    <CFormInput id="formId" label="Report Identifier" value={currentReport.uniqueIdentifier} />
                </CForm>
            </CPageContent>
        </CPage>
    );
}