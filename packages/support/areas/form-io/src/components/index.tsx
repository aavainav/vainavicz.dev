import React from "react";

import { CContainer } from "@common/ui/dist/components/container";
import { CForm } from "@common/ui/dist/components/form";
import { CPage } from "@common/ui/dist/components/page";
import { CPageContent } from "@common/ui/dist/components/page/page-content";
import { CPageHeader } from "@common/ui/dist/components/page/page-header";

/* interface IFormIOProps {
    readonly title?: string;
    readonly subtitle?: string;
    readonly currentReport: ReportModel;
} */

export default function FormIO(): React.JSX.Element {
    return (
        <CContainer>
            <CPage>
                <CPageHeader title="Form IO" subtitle="View custom components for form io" />
                <CPageContent>
                    <CForm>
                        
                    </CForm>
                </CPageContent>
            </CPage>
        </CContainer>
    );
}