import React, { useState } from "react";
import { useService } from "@common/react";
import { IEditableForm, IFormService } from "@support/workbench";

import { CAlert } from "@common/ui/dist/components/alert";
import { CButton } from "@common/ui/dist/components/button";
import { CContainer } from "@common/ui/dist/components/container";
import { CFormControl } from "@common/ui/dist/components/form-control";
import { CFormInput } from "@common/ui/dist/components/form-input";
import { CGrid } from "@common/ui/dist/components/grid";
import { CPage } from "@common/ui/dist/components/page";
import { CPageContent } from "@common/ui/dist/components/page/page-content";
import { CPageHeader } from "@common/ui/dist/components/page/page-header";
import { CSpinner } from "@common/ui/dist/components/spinner";

import { AgencyModel } from "../../models";
//import { IAgencyService } from "../../services";

interface IAgencyDetailsProps {
    readonly agency: AgencyModel;
}

/** Defines the agency component for viewing and modifying agency details. */
export const AgencyDetails = ({ agency }: IAgencyDetailsProps): React.JSX.Element => {
    //const agencyService = useService<IAgencyService>(IAgencyService);
    const formService = useService<IFormService>(IFormService);

    const [currentError] = useState<string>("");
    const [currentAgency, setCurrentAgency] = useState<AgencyModel>(agency);
    const [savedSuccessfully] = useState<boolean>(false);

    const [editableForm] = useState<IEditableForm<AgencyModel, any>>(formService.createEditableForm({
        data: currentAgency,
        validate: (data) => { return data.validate() },
        save: async (data) => {
            return true;
        }
    }));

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
                    <CGrid>
                        {!savedSuccessfully && currentError.length > 0 && (
                            <CGrid.Row>
                                <CAlert type="danger" dismissible>{currentError}</CAlert>
                            </CGrid.Row>
                        )}
                        {savedSuccessfully && (
                            <CGrid.Row>
                                <CAlert type="success" dismissible>The agency has been successfully saved.</CAlert>
                            </CGrid.Row>
                        )}
                        <CGrid.Row>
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
                    </CGrid>
                </CPageContent>
            </CPage>
        </CContainer>
    );
}