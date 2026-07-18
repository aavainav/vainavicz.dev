import React, { useState } from "react";

import CButton from "@common/ui/dist/components/button";
import CForm from "@common/ui/dist/components/form";
import CFormInput from "@common/ui/dist/components/form-input";
import CIcon from "@common/ui/dist/components/icon";
import { ICPaneContentProps } from "@common/ui/dist/components/nav-tabs";
import CPage from "@common/ui/dist/components/page";
import CPageContent from "@common/ui/dist/components/page/page-content";
import CPageHeader from "@common/ui/dist/components/page/page-header";

import { IReport, EthosTabModel } from "../../models";

interface IEthosTabProps extends ICPaneContentProps<IReport> {
}

/** Defines the ethos tab in the nav tab. */
export default function EthosTab({ report }: IEthosTabProps): React.JSX.Element {
    const [model] = useState<EthosTabModel>(EthosTabModel.create({ 
        name: report.agencyOri
    }));

    return (
        <CPage>
            <CPageHeader title="Ethos" subtitle="This tab is for supporting reports related to Ethos.">
                <CButton id="page-header-audit-history__button" type="button" variant="primary" size="lg"><CIcon icon="clock-history" /></CButton>
                <CButton id="page-header-save__button" type="button" variant="primary" size="lg">Save</CButton>
                <CButton id="page-header-cancel__button" type="button" variant="secondary" size="lg">Cancel</CButton>
            </CPageHeader>
            <CPageContent>
                <CForm>
                    <CFormInput id="formId" label="Report Identifier" value={model.name} />
                </CForm>
                <div>
                    <small>{report.createdBy.fullName}</small>
                    <small>{report.createdBy.agency.name}</small>
                    <small>{report.id}</small>
                </div>
            </CPageContent>
        </CPage>
    );
}