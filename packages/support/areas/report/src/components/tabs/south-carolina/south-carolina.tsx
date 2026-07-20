import React, { useState } from "react";

import { CForm } from "@common/ui/dist/components/form";
import { CFormInput } from "@common/ui/dist/components/form-input";
import { ICPaneContentProps } from "@common/ui/dist/components/nav-tab";
import { CPage } from "@common/ui/dist/components/page";
import { CPageContent } from "@common/ui/dist/components/page/page-content";
import { CPageHeader } from "@common/ui/dist/components/page/page-header";

import { IReport, SouthCarolinaStatus, SouthCarolinaTabModel } from "../../../models";

interface ISouthCarolinaTabProps extends ICPaneContentProps<IReport> {
}

export default function SouthCarolinaTab({ report }: ISouthCarolinaTabProps): React.JSX.Element {
    const [model] = useState<SouthCarolinaTabModel>(SouthCarolinaTabModel.create({ 
        status: SouthCarolinaStatus.pending
    }));

    return (
        <CPage>
            <CPageHeader title="South Carolina" subtitle="Use this for SC related stuff" />
            <CPageContent>
                <CForm>
                    <CFormInput id="formId" label="Report Identifier" value={model.status} />
                </CForm>
            </CPageContent>
        </CPage>
    );
}