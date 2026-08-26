import React from "react";
import { TicketNumberType, TicketSourceType } from "@api/ethos";

import { CButton } from "@common/ui/dist/components/button";
import { CCard } from "@common/ui/dist/components/card";
import { CContainer } from "@common/ui/dist/components/container";
import { CFormControl } from "@common/ui/dist/components/form-control";
import { CFormInput } from "@common/ui/dist/components/form-input";
import { CGrid } from "@common/ui/dist/components/grid";
import { CPage } from "@common/ui/dist/components/page";
import { CPageContent } from "@common/ui/dist/components/page/page-content";
import { CPageHeader } from "@common/ui/dist/components/page/page-header";

import { TicketNumberModel } from "../../models";

function formatDate(value: string): string {
    const date = new Date(value);
    return isNaN(date.getTime()) ? value : date.toLocaleString();
}

interface ITicketNumberDetailsProps {
    readonly ticketNumber: TicketNumberModel;
    /** Invoked when the user closes the details view. */
    readonly onClose?: () => void;
}

/** Defines the ticket number component for viewing ticket number details. */
export const TicketNumberDetails = ({ ticketNumber, onClose }: ITicketNumberDetailsProps): React.JSX.Element => {
    return (
        <CContainer>
            <CPage>
                <CPageHeader title="Ticket Number Details" subtitle="View the details for the following ticket number." borderVisibility="visible">
                    <CButton
                        id="page-header-ticket-number-close__button"
                        type="button"
                        variant="outline-secondary"
                        onClick={onClose}
                    >
                        Back
                    </CButton>
                </CPageHeader>
                <CPageContent>
                    <CCard>
                        <CCard.Header>
                            <h5 className="m-0">Ticket number info</h5>
                        </CCard.Header>
                        <CCard.Body>
                            <CGrid>
                                <CGrid.Row>
                                    <CGrid.Column>
                                        <CFormControl label="Number" labelFor="ticket-number-details__number">
                                            <CFormInput
                                                id="ticket-number-details__number"
                                                disabled
                                                value={`${ticketNumber.prefix}${ticketNumber.number}${ticketNumber.suffix}`}
                                            />
                                        </CFormControl>
                                    </CGrid.Column>
                                    <CGrid.Column>
                                        <CFormControl label="Agency" labelFor="ticket-number-details__agency-ori">
                                            <CFormInput
                                                id="ticket-number-details__agency-ori"
                                                disabled
                                                value={ticketNumber.agencyOri}
                                            />
                                        </CFormControl>
                                    </CGrid.Column>
                                </CGrid.Row>
                                <CGrid.Row>
                                    <CGrid.Column>
                                        <CFormControl label="Type" labelFor="ticket-number-details__type">
                                            <CFormInput
                                                id="ticket-number-details__type"
                                                disabled
                                                value={TicketNumberType[ticketNumber.numberType.type]}
                                            />
                                        </CFormControl>
                                    </CGrid.Column>
                                    <CGrid.Column>
                                        <CFormControl label="Source" labelFor="ticket-number-details__source">
                                            <CFormInput
                                                id="ticket-number-details__source"
                                                disabled
                                                value={TicketSourceType[ticketNumber.sourceType.type]}
                                            />
                                        </CFormControl>
                                    </CGrid.Column>
                                    <CGrid.Column>
                                        <CFormControl label="Infinite" labelFor="ticket-number-details__infinite">
                                            <CFormInput
                                                id="ticket-number-details__infinite"
                                                disabled
                                                value={ticketNumber.isInfinite ? "Yes" : "No"}
                                            />
                                        </CFormControl>
                                    </CGrid.Column>
                                </CGrid.Row>
                                <CGrid.Row>
                                    <CGrid.Column>
                                        <CFormControl label="Created" labelFor="ticket-number-details__created">
                                            <CFormInput
                                                id="ticket-number-details__created"
                                                disabled
                                                value={formatDate(ticketNumber.created)}
                                            />
                                        </CFormControl>
                                    </CGrid.Column>
                                    <CGrid.Column>
                                        <CFormControl label="Created By" labelFor="ticket-number-details__created-by">
                                            <CFormInput
                                                id="ticket-number-details__created-by"
                                                disabled
                                                value={ticketNumber.createByFullName}
                                            />
                                        </CFormControl>
                                    </CGrid.Column>
                                </CGrid.Row>
                                <CGrid.Row>
                                    <CGrid.Column>
                                        <CFormControl label="Last Updated" labelFor="ticket-number-details__last-updated">
                                            <CFormInput
                                                id="ticket-number-details__last-updated"
                                                disabled
                                                value={formatDate(ticketNumber.lastUpdated)}
                                            />
                                        </CFormControl>
                                    </CGrid.Column>
                                    <CGrid.Column>
                                        <CFormControl label="Last Updated By" labelFor="ticket-number-details__last-updated-by">
                                            <CFormInput
                                                id="ticket-number-details__last-updated-by"
                                                disabled
                                                value={ticketNumber.lastUpdatedByFullName}
                                            />
                                        </CFormControl>
                                    </CGrid.Column>
                                </CGrid.Row>
                            </CGrid>
                        </CCard.Body>
                    </CCard>
                </CPageContent>
            </CPage>
        </CContainer>
    );
}
