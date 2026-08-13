import React from "react";

import { CForm } from "@common/ui/dist/components/form";
import { CPage } from "@common/ui/dist/components/page";
import { CPageContent } from "@common/ui/dist/components/page/page-content";
import { CPageHeader } from "@common/ui/dist/components/page/page-header";

export default function Form(): React.JSX.Element {
    return (
        <CPage>
            <CPageHeader title="Form" subtitle="Form" />
            <CPageContent>
                <CForm>
                </CForm>
            </CPageContent>
        </CPage>
    );
}