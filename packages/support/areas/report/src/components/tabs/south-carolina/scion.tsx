import React from "react";

import { CForm } from "@common/ui/dist/components/form";
import { CFormInput } from "@common/ui/dist/components/form-input";
import { CPage } from "@common/ui/dist/components/page";
import { CPageContent } from "@common/ui/dist/components/page/page-content";
import { CPageHeader } from "@common/ui/dist/components/page/page-header";

export default function ScionTab(): React.JSX.Element {
    return (
        <CPage>
            <CPageHeader title="South Carolina" subtitle="Use this for SC related stuff" />
            <CPageContent>
                <CForm>
                    <CFormInput id="formId" label="Report Identifier" />
                </CForm>
            </CPageContent>
        </CPage>
    );
}