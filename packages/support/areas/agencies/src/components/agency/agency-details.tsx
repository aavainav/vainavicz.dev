import React, { useState } from "react";
import { useService } from "@common/react";
import { toValidateResult, useEditableForm } from "@support/workbench";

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

import { AgencyModel } from "../../models";
import { IAgencyService } from "../../services";

interface IAgencyDetailsProps {
    readonly agency: AgencyModel;
}

/** Defines the agency component for viewing and modifying agency details. */
export const AgencyDetails = ({ agency }: IAgencyDetailsProps): React.JSX.Element => {
    const agencyService = useService<IAgencyService>(IAgencyService);

    const [currentError, setCurrentError] = useState<string>("");
    const [savedSuccessfully, setSavedSuccessfully] = useState<boolean>(false);

    const { form: agencyForm, data: currentModel } = useEditableForm<AgencyModel, boolean>(() => ({
        data: agency,
        disableAutoDispose: true,
        validate: (data) => toValidateResult(data.validate()),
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

    if (!agencyForm || !currentModel) {
        return (<div>loading</div>);
    }

    return (
        <CContainer>
            <CPage>
                <CPageHeader title="Agency Details" subtitle="Create or edit the following agency details." borderVisibility="visible">
                    <CButton 
                        id="page-header-agency-new__button" 
                        disabled={currentModel.isNew() || agencyForm.isSaving}
                        type="button" 
                        variant="secondary" 
                        onClick={() => agencyForm.saveChanges()}
                    >
                        Save
                        {agencyForm.isSaving && <CSpinner variant="secondary" size="sm" />}
                    </CButton>
                    <CButton 
                        id="page-header-agency-cancel__button" 
                        disabled={currentModel.isNew() || agencyForm.isSaving}
                        type="button" 
                        variant="outline-secondary" 
                        onClick={() => agencyForm.close("/users", /*discardChanges */ true)}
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
                                        <CFormControl label="Ori" labelFor="agency-details__ori" feedback={currentModel.errors.ori} required>
                                            <CFormInput 
                                                id="agency-details__ori" 
                                                invalid={currentModel.hasError("ori")}
                                                value={currentModel.ori} 
                                                onChange={(newValue) => agencyForm.update({ ori: newValue })} 
                                            />
                                        </CFormControl>
                                    </CGrid.Column>
                                    <CGrid.Column>
                                        <CFormControl label="Name" labelFor="agency-details__name" feedback={currentModel.errors.name} required>
                                            <CFormInput 
                                                id="agency-details__name" 
                                                invalid={currentModel.hasError("name")}
                                                value={currentModel.name} 
                                                onChange={(newValue) => agencyForm.update({ name: newValue })} 
                                            />
                                        </CFormControl>
                                    </CGrid.Column>
                                </CGrid.Row>
                                <CGrid.Row>
                                    <CGrid.Column>
                                        <CFormControl label="Address 1" labelFor="agency-details__address1" feedback={currentModel.errors.address1}>
                                            <CFormInput 
                                                id="agency-details__address1" 
                                                invalid={currentModel.hasError("address1")}
                                                value={currentModel.address1} 
                                                onChange={(newValue) => agencyForm.update({ address1: newValue })} 
                                            />
                                        </CFormControl>
                                    </CGrid.Column>
                                    <CGrid.Column>
                                        <CFormControl label="Address 2" labelFor="agency-details__address2" feedback={currentModel.errors.address2}>
                                            <CFormInput 
                                                id="agency-details__address2" 
                                                invalid={currentModel.hasError("address2")}
                                                value={currentModel.address2} 
                                                onChange={(newValue) => agencyForm.update({ address2: newValue })} 
                                            />
                                        </CFormControl>
                                    </CGrid.Column>
                                </CGrid.Row>
                                <CGrid.Row>
                                    <CGrid.Column>
                                        <CFormControl label="City" labelFor="agency-details__city" feedback={currentModel.errors.city}>
                                            <CFormInput 
                                                id="agency-details__city" 
                                                invalid={currentModel.hasError("city")}
                                                value={currentModel.city} 
                                                onChange={(newValue) => agencyForm.update({ city: newValue })} 
                                            />
                                        </CFormControl>
                                    </CGrid.Column>
                                    <CGrid.Column>
                                        <CFormControl label="State" labelFor="agency-details__state" feedback={currentModel.errors.state}>
                                            <CFormInput 
                                                id="agency-details__state" 
                                                invalid={currentModel.hasError("state")}
                                                value={currentModel.state} 
                                                onChange={(newValue) => agencyForm.update({ state: newValue })} 
                                            />
                                        </CFormControl>
                                    </CGrid.Column>
                                    <CGrid.Column>
                                        <CFormControl label="Zip" labelFor="agency-details__zip" feedback={currentModel.errors.zip}>
                                            <CFormInput 
                                                id="agency-details__zip" 
                                                invalid={currentModel.hasError("zip")}
                                                value={currentModel.zip} 
                                                onChange={(newValue) => agencyForm.update({ zip: newValue })} 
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