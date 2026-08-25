import React from "react";

import { CCard } from "@common/ui/dist/components/card";
import { CContainer } from "@common/ui/dist/components/container";
import { CGrid } from "@common/ui/dist/components/grid";
import { CPage } from "@common/ui/dist/components/page";
import { CPageContent } from "@common/ui/dist/components/page/page-content";
import { CPageHeader } from "@common/ui/dist/components/page/page-header";

import { ICompanionPaneProps } from "../../../../services";


/** Defines the companion pane component. This is a component that will be displayed inside the companions navtab. */
export const CompanionPane = ({ companion }: ICompanionPaneProps): React.JSX.Element => {
    return (
        <CContainer>
            <CPage>
                <CPageHeader title="Companion" borderVisibility="visible"></CPageHeader>
                <CPageContent>
                    <CCard>
                        <CCard.Header>
                            <h5 className="m-0">Author Info</h5>
                        </CCard.Header>
                        <CCard.Body>
                            <CGrid>
                                <CGrid.Row>
                                    <CGrid.Column><h6 className="fw-light">Id: </h6><small className="fw-bold text-secondary">{companion.authorUser?.id}</small></CGrid.Column>
                                    <CGrid.Column><h6 className="fw-light">Name:  </h6><small className="fw-bold text-secondary">{companion.authorUser?.fullName}</small></CGrid.Column>
                                    <CGrid.Column><h6 className="fw-light">Officer Id: </h6><small className="fw-bold text-secondary">{companion.authorUser?.officerId}</small></CGrid.Column>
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
                                    <CGrid.Column><h6 className="fw-light">Form Instance Id: </h6><small className="fw-bold text-secondary">{companion.id}</small></CGrid.Column>
                                    <CGrid.Column><h6 className="fw-light">Client Unique Identifier: </h6><small className="fw-bold text-secondary">{companion.uniqueIdentifier}</small></CGrid.Column>
                                    <CGrid.Column><h6 className="fw-light">Configuration Id: </h6><small className="fw-bold text-secondary">{companion.formConfigurationId}</small></CGrid.Column>
                                </CGrid.Row>
                                <CGrid.Row>
                                    <CGrid.Column><h6 className="fw-light">Type: </h6><small className="fw-bold text-secondary">{companion.formType}</small></CGrid.Column>
                                    <CGrid.Column><h6 className="fw-light">Version: </h6><small className="fw-bold text-secondary">{companion.version}</small></CGrid.Column>
                                    <CGrid.Column><h6 className="fw-light">Status: </h6><small className="fw-bold text-secondary">{companion.status}</small></CGrid.Column>
                                </CGrid.Row>
                                <CGrid.Row>
                                    <CGrid.Column><h6 className="fw-light">Supplement?: </h6><small className="fw-bold text-secondary">{companion.isSupplement}</small></CGrid.Column>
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
                                    <CGrid.Column><h6 className="fw-light">Inbox Id: </h6><small className="fw-bold text-secondary">{companion.inboxId}</small></CGrid.Column>
                                    <CGrid.Column><h6 className="fw-light">Inbox Name: </h6><small className="fw-bold text-secondary">{companion.inboxName}</small></CGrid.Column>
                                    <CGrid.Column><h6 className="fw-light">wfInboxId: </h6><small className="fw-bold text-secondary">{companion.wfInboxId}</small></CGrid.Column>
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
                                    <small className="fw-bold text-secondary">{companion.serializedData ? companion.serializedData : "No report data could be found."}</small>
                                </CGrid.Row>
                            </CGrid>
                        </CCard.Body>
                    </CCard>
                </CPageContent>
            </CPage>
        </CContainer>
    );
}