import React, { useState } from "react";

import { CButton } from "@common/ui/dist/components/button";
import { CCard } from "@common/ui/dist/components/card";
import { CForm } from "@common/ui/dist/components/form";
import { CFormInput } from "@common/ui/dist/components/form-input";
import { CGrid } from "@common/ui/dist/components/grid";
import { CIcon } from "@common/ui/dist/components/icon";
import { COffCanvasContext } from "@common/ui/dist/components/off-canvas";
import { ICPaneContentProps } from "@common/ui/dist/components/nav-tab";
import { CPage } from "@common/ui/dist/components/page";
import { CPageContent } from "@common/ui/dist/components/page/page-content";
import { CPageHeader } from "@common/ui/dist/components/page/page-header";
import { CTooltip } from "@common/ui/dist/components/tooltip";

import AuditHistory from "../../audit-history";
import { IReport, EthosTabModel } from "../../../models";

interface IEthosTabProps extends ICPaneContentProps<IReport> {
}

/** Defines the ethos tab in the nav tab. */
export default function EthosTab({ report }: IEthosTabProps): React.JSX.Element {
    const [model] = useState<EthosTabModel>(EthosTabModel.create({ 
        name: report.agencyOri
    }));

    const [_showAuditHistory, setShowAuditHistory] = useState<boolean>(false);

    const showAuditHistory = (): void => setShowAuditHistory(true);
    const hideAuditHistory = (): void => setShowAuditHistory(false);

    return (
        <CPage>
            <COffCanvasContext.Provider value={{ showOffCanvas: _showAuditHistory, hideOffCanvas: hideAuditHistory }}>
                <AuditHistory entries={report.historyEntries} />
            </COffCanvasContext.Provider>
            <CPageHeader title="Ethos" subtitle="This tab is for supporting reports related to Ethos.">
                <CTooltip text="View audit history">
                    <CButton id="page-header-audit-history__button" type="button" variant="primary" size="lg" onClick={showAuditHistory}>
                        <CIcon icon="clock-history" />
                    </CButton>
                </CTooltip>
                <CButton id="page-header-save__button" type="button" variant="primary" size="lg">Save</CButton>
                <CButton id="page-header-cancel__button" type="button" variant="secondary" size="lg">Cancel</CButton>
            </CPageHeader>
            <CPageContent>
                <CForm>
                    <CFormInput id="formId" label="Report Identifier" value={model.name} />
                </CForm>
                <CCard>
                    <CCard.Header>
                        <h5>Author Info</h5>
                    </CCard.Header>
                    <CCard.Body>
                        <CGrid>
                            <CGrid.Row>
                                <CGrid.Column><h6>Id: </h6><small>{report.authorId}</small></CGrid.Column>
                                <CGrid.Column><h6>Name:  </h6><small>{report.createdBy.fullName}</small></CGrid.Column>
                                <CGrid.Column><h6>Officer Id: </h6><small>{report.createdBy.officerId}</small></CGrid.Column>
                            </CGrid.Row>
                        </CGrid>
                    </CCard.Body>
                </CCard>
                <CCard>
                    <CCard.Header>
                        <h5>Report Details</h5>
                    </CCard.Header>
                    <CCard.Body>
                        <CGrid>
                            <CGrid.Row>
                                <CGrid.Column><h6>Id: </h6><small>{report.reportId}</small></CGrid.Column>
                                <CGrid.Column><h6>Client Unique Identifier: </h6><small>{report.uniqueIdentifier}</small></CGrid.Column>
                                <CGrid.Column><h6>Configuration Id: </h6><small>{report.configurationId}</small></CGrid.Column>
                            </CGrid.Row>
                            <CGrid.Row>
                                <CGrid.Column><h6>Type: </h6><small>{report.type}</small></CGrid.Column>
                                <CGrid.Column><h6>Version: </h6><small>{report.version}</small></CGrid.Column>
                                <CGrid.Column><h6>Status: </h6><small>{report.status}</small></CGrid.Column>
                            </CGrid.Row>
                            <CGrid.Row>
                                <CGrid.Column><h6>Supplement?: </h6><small>{report.isSupplement}</small></CGrid.Column>
                                <CGrid.Column><h6>Parent Instance Id: </h6><small>{report.parentInstanceId}</small></CGrid.Column>
                                <CGrid.Column><h6>Status: </h6><small>{report.status}</small></CGrid.Column>
                            </CGrid.Row>
                        </CGrid>
                    </CCard.Body>
                </CCard>
                <CCard>
                    <CCard.Header>
                        <h5>Serialized Data</h5>
                    </CCard.Header>
                    <CCard.Body>
                        <CGrid>
                            <CGrid.Row>
                                {report.data ? report.data : "No report data could be found."}
                            </CGrid.Row>
                        </CGrid>
                    </CCard.Body>
                </CCard>
            </CPageContent>
        </CPage>
    );
}