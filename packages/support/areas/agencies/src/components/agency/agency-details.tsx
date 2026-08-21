import React, { useEffect, useState } from "react";
import { useService } from "@common/react";
import { IEditableForm, IFormService } from "@support/workbench";

import { CAlert } from "@common/ui/dist/components/alert";
import { CButton } from "@common/ui/dist/components/button";
import { CCard } from "@common/ui/dist/components/card";
import { CContainer } from "@common/ui/dist/components/container";
import { CFormControl } from "@common/ui/dist/components/form-control";
import { CFormInput } from "@common/ui/dist/components/form-input";
import { CGrid } from "@common/ui/dist/components/grid";
import { CPage } from "@common/ui/dist/components/page";
import { CPageContent } from "@common/ui/dist/components/page/page-content";
import { CPageHeader } from "@common/ui/dist/components/page/page-header";
import { CSpinner } from "@common/ui/dist/components/spinner";
import { useDisposables } from "@common/ui/dist/utils/disposable";

import { AgencyModel } from "../../models";
import { IAgencyService } from "../../services";

interface IAgencyDetailsProps {
    readonly agency: AgencyModel;
}

/** Defines the agency component for viewing and modifying agency details. */
export const AgencyDetails = ({ agency }: IAgencyDetailsProps): React.JSX.Element => {
    const disposables = useDisposables();

    const agencyService = useService<IAgencyService>(IAgencyService);
    const formService = useService<IFormService>(IFormService);

    const [currentError, setCurrentError] = useState<string>("");
    const [currentAgency, setCurrentAgency] = useState<AgencyModel>(agency);
    const [savedSuccessfully, setSavedSuccessfully] = useState<boolean>(false);

    const [editableForm, setEditableForm] = useState<IEditableForm<AgencyModel, any>>(formService.createEditableForm({
        data: currentAgency,
        validate: (data) => { return data.validate() },
        save: async (data) => {
            const snapshot = data.getSnapshot();
            const result = await agencyService.addAgency({
                additionalInfo: {},
                address1: snapshot.address1,
                address2: snapshot.address2,
                applicationId: 0,
                city: snapshot.city,
                name: snapshot.name,
                ori: snapshot.ori,
                permissions: [],
                state: snapshot.state,
                userCount: 0,
                zip: snapshot.zip
            });

            if (!result.success) {
                setCurrentError("There was an issue adding the agency details. Try again later.");
                setSavedSuccessfully(false);
                return result.success;
            }

            setSavedSuccessfully(true);
            return result.success;
        }
    }));

    useEffect(() => {
        disposables.add(editableForm.onEditableFormChanged(() => { setEditableForm(Object.assign(Object.create(Object.getPrototypeOf(editableForm)), editableForm)) }));

    }, [editableForm, disposables]);

    return (
        <CContainer>
            <CPage>
                <CPageHeader title="Agency Details" subtitle="Create or edit the following agency details." borderVisibility="visible">
                    <CButton 
                        id="page-header-agency-new__button" 
                        disabled={currentAgency.isNew() || editableForm.isSaving}
                        type="button" 
                        variant="secondary" 
                        onClick={() => editableForm.saveChanges()}
                    >
                        Save
                        {editableForm.isSaving && <CSpinner variant="secondary" size="sm" />}
                    </CButton>
                    <CButton 
                        id="page-header-agency-cancel__button" 
                        disabled={currentAgency.isNew() || editableForm.isSaving}
                        type="button" 
                        variant="outline-secondary" 
                        onClick={() => editableForm.close("/users", /*discardChanges */ true)}
                    >
                        Cancel
                    </CButton>
                </CPageHeader>
                <CPageContent>
                    {!savedSuccessfully && currentError.length > 0 && (
                        <CAlert type="danger" dismissible>{currentError}</CAlert>
                    )}
                    {savedSuccessfully && (
                        <CAlert type="success" dismissible>The agency has been successfully saved.</CAlert>
                    )}
                    <CCard>
                        <CCard.Header>
                            <h5 className="m-0">Agency info</h5>
                        </CCard.Header> 
                        <CCard.Body>
                            <CGrid>
                                <CGrid.Row>
                                    <CGrid.Column>
                                        <CFormControl label="Ori" labelFor="agency-details__ori" feedback={currentAgency.errors.ori} required>
                                            <CFormInput 
                                                id="agency-details__ori" 
                                                invalid={currentAgency.hasError("ori")}
                                                value={currentAgency.ori} 
                                                onChange={(newValue) => setCurrentAgency(prev => prev.copy({ ori: newValue }))} 
                                            />
                                        </CFormControl>
                                    </CGrid.Column>
                                    <CGrid.Column>
                                        <CFormControl label="Name" labelFor="agency-details__name" feedback={currentAgency.errors.name} required>
                                            <CFormInput 
                                                id="agency-details__name" 
                                                invalid={currentAgency.hasError("name")}
                                                value={currentAgency.name} 
                                                onChange={(newValue) => setCurrentAgency(prev => prev.copy({ name: newValue }))} 
                                            />
                                        </CFormControl>
                                    </CGrid.Column>
                                </CGrid.Row>
                                <CGrid.Row>
                                    <CGrid.Column>
                                        <CFormControl label="Address 1" labelFor="agency-details__address1" feedback={currentAgency.errors.address1}>
                                            <CFormInput 
                                                id="agency-details__address1" 
                                                invalid={currentAgency.hasError("address1")}
                                                value={currentAgency.address1} 
                                                onChange={(newValue) => setCurrentAgency(prev => prev.copy({ address1: newValue }))} 
                                            />
                                        </CFormControl>
                                    </CGrid.Column>
                                    <CGrid.Column>
                                        <CFormControl label="Address 2" labelFor="agency-details__address2" feedback={currentAgency.errors.address2}>
                                            <CFormInput 
                                                id="agency-details__address2" 
                                                invalid={currentAgency.hasError("address2")}
                                                value={currentAgency.address2} 
                                                onChange={(newValue) => setCurrentAgency(prev => prev.copy({ address2: newValue }))} 
                                            />
                                        </CFormControl>
                                    </CGrid.Column>
                                </CGrid.Row>
                                <CGrid.Row>
                                    <CGrid.Column>
                                        <CFormControl label="City" labelFor="agency-details__city" feedback={currentAgency.errors.city}>
                                            <CFormInput 
                                                id="agency-details__city" 
                                                invalid={currentAgency.hasError("city")}
                                                value={currentAgency.city} 
                                                onChange={(newValue) => setCurrentAgency(prev => prev.copy({ city: newValue }))} 
                                            />
                                        </CFormControl>
                                    </CGrid.Column>
                                    <CGrid.Column>
                                        <CFormControl label="State" labelFor="agency-details__state" feedback={currentAgency.errors.state}>
                                            <CFormInput 
                                                id="agency-details__state" 
                                                invalid={currentAgency.hasError("state")}
                                                value={currentAgency.state} 
                                                onChange={(newValue) => setCurrentAgency(prev => prev.copy({ state: newValue }))} 
                                            />
                                        </CFormControl>
                                    </CGrid.Column>
                                    <CGrid.Column>
                                        <CFormControl label="Zip" labelFor="agency-details__zip" feedback={currentAgency.errors.zip}>
                                            <CFormInput 
                                                id="agency-details__zip" 
                                                invalid={currentAgency.hasError("zip")}
                                                value={currentAgency.zip} 
                                                onChange={(newValue) => setCurrentAgency(prev => prev.copy({ zip: newValue }))} 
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