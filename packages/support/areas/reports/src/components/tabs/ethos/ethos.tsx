import React, { useState } from "react";
import { useService } from "@common/react";

import { CButton } from "@common/ui/dist/components/button";
import { CCard } from "@common/ui/dist/components/card";
import { CGrid } from "@common/ui/dist/components/grid";
import { CIcon } from "@common/ui/dist/components/icon";
import { COffCanvasContext } from "@common/ui/dist/components/off-canvas";
import { CPage } from "@common/ui/dist/components/page";
import { CPageContent } from "@common/ui/dist/components/page/page-content";
import { CPageHeader } from "@common/ui/dist/components/page/page-header";
import { CTooltip } from "@common/ui/dist/components/tooltip";

import { IModalService } from "@support/workbench";

import { AuditHistory } from "./audit-history";
import { CompanionsLoader } from "./companions";
import { IndexedDbData } from "./indexed-db-data";

import { IEthosTabService } from "../../../services";

/** Defines the ethos tab in the navtab. */
export default function EthosTab(): React.JSX.Element {
    const currentModel = useService<IEthosTabService>(IEthosTabService).model;
    const [showAuditHistory, setShowAuditHistory] = useState<boolean>(false);

    const modalService = useService<IModalService>(IModalService);

    const toggleAuditHistory = (): void => setShowAuditHistory(!showAuditHistory);
    const hideAuditHistory = (): void => setShowAuditHistory(false);

    const showCompanionModal = () => {
        modalService.showModal({
            title: "Companions",
            content: CompanionsLoader,
            fullscreen: true,
            actions: [
                {
                    title: "Close",
                    primary: false,
                    invoke: async () => ({ result: true })
                }
            ],
            persistent: false
        });
    };

    const showIndexedDbDataModal = () => {
        modalService.showModal({
            title: "Indexed Db Data",
            content: IndexedDbData,
            contentProps: { 
                "uniqueIdentifer": currentModel.uniqueIdentifier,
                "userId": currentModel.authorUser?.id
            },
            actions: [
                {
                    title: "Close",
                    primary: false,
                    invoke: async () => ({ result: true })
                }
            ],
            persistent: false
        });
    };

    return (
        <CPage>
            <COffCanvasContext.Provider value={{ showOffCanvas: showAuditHistory, hideOffCanvas: hideAuditHistory }}>
                <AuditHistory reportId={currentModel.formId} />
            </COffCanvasContext.Provider>
            <CPageHeader title="Ethos" subtitle="This tab is for Ethos related report information." borderVisibility="visible">
                <CTooltip text="View companion data">
                    <CButton id="page-header-companion__button" type="button" variant="outline-primary" onClick={showCompanionModal}>
                        <CIcon icon="folder-fill" size="sm" />
                    </CButton>
                </CTooltip> 

                <CTooltip text="Check indexed db data">
                    <CButton id="page-header-indexed-db-data__button" type="button" variant="outline-primary" onClick={showIndexedDbDataModal}>
                        <CIcon icon="database-fill-exclamation" size="sm" />
                    </CButton>
                </CTooltip> 

                <CTooltip text="View audit history">
                    <CButton id="page-header-audit-history__button" type="button" variant="outline-primary" onClick={toggleAuditHistory}>
                        <CIcon icon="clock-history" size="sm" />
                    </CButton>
                </CTooltip>
            </CPageHeader>
            <CPageContent>
                <CCard>
                    <CCard.Header>
                        <h5 className="m-0">Author Info</h5>
                    </CCard.Header>
                    <CCard.Body>
                        <CGrid>
                            <CGrid.Row>
                                <CGrid.Column><h6 className="fw-light">Id: </h6><small className="fw-bold text-secondary">{currentModel?.authorUser?.id}</small></CGrid.Column>
                                <CGrid.Column><h6 className="fw-light">Name:  </h6><small className="fw-bold text-secondary">{currentModel?.authorUser?.fullName}</small></CGrid.Column>
                                <CGrid.Column><h6 className="fw-light">Officer Id: </h6><small className="fw-bold text-secondary">{currentModel?.authorUser?.officerId}</small></CGrid.Column>
                            </CGrid.Row>
                        </CGrid>
                    </CCard.Body>
                </CCard>
                <CCard>
                    <CCard.Header>
                        <h5 className="m-0">Report Details</h5>
                    </CCard.Header>
                    <CCard.Body>
                        <CGrid>
                            <CGrid.Row>
                                <CGrid.Column><h6 className="fw-light">Form Instance Id: </h6><small className="fw-bold text-secondary">{currentModel.formId}</small></CGrid.Column>
                                <CGrid.Column><h6 className="fw-light">Client Unique Identifier: </h6><small className="fw-bold text-secondary">{currentModel.uniqueIdentifier}</small></CGrid.Column>
                                <CGrid.Column><h6 className="fw-light">Configuration Id: </h6><small className="fw-bold text-secondary">{currentModel.formConfigurationId}</small></CGrid.Column>
                            </CGrid.Row>
                            <CGrid.Row>
                                <CGrid.Column><h6 className="fw-light">Type: </h6><small className="fw-bold text-secondary">{currentModel.formType}</small></CGrid.Column>
                                <CGrid.Column><h6 className="fw-light">Version: </h6><small className="fw-bold text-secondary">{currentModel.version}</small></CGrid.Column>
                                <CGrid.Column><h6 className="fw-light">Status: </h6><small className="fw-bold text-secondary">{currentModel.status}</small></CGrid.Column>
                            </CGrid.Row>
                            <CGrid.Row>
                                <CGrid.Column><h6 className="fw-light">Supplement?: </h6><small className="fw-bold text-secondary">{currentModel.isSupplement}</small></CGrid.Column>
                                <CGrid.Column><h6 className="fw-light">Parent Instance Id: </h6><small className="fw-bold text-secondary"></small></CGrid.Column>
                                <CGrid.Column><h6 className="fw-light">Status: </h6><small className="fw-bold text-secondary"></small></CGrid.Column>
                            </CGrid.Row>
                        </CGrid>
                    </CCard.Body>
                </CCard>
                <CCard>
                    <CCard.Header>
                        <h5 className="m-0">Workflow</h5>
                    </CCard.Header>
                    <CCard.Body>
                        <CGrid>
                            <CGrid.Row>
                                <CGrid.Column><h6 className="fw-light">Inbox Id: </h6><small className="fw-bold text-secondary">{currentModel.inboxId}</small></CGrid.Column>
                                <CGrid.Column><h6 className="fw-light">Inbox Name: </h6><small className="fw-bold text-secondary">{currentModel.inboxName}</small></CGrid.Column>
                                <CGrid.Column><h6 className="fw-light">wfInboxId: </h6><small className="fw-bold text-secondary">{currentModel.wfInboxId}</small></CGrid.Column>
                            </CGrid.Row>
                        </CGrid>
                    </CCard.Body>
                </CCard>
                <CCard>
                    <CCard.Header>
                        <h5 className="m-0">Serialized Data</h5>
                    </CCard.Header>
                    <CCard.Body>
                        <CGrid>
                            <CGrid.Row>
                                <small className="fw-bold text-secondary">{currentModel.serializedData ? currentModel.serializedData : "No report data could be found."}</small>
                            </CGrid.Row>
                        </CGrid>
                    </CCard.Body>
                </CCard>
            </CPageContent>
        </CPage>
    );
}