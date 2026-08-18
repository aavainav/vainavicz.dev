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

import { UserModel } from "../../models";
import { IUserService } from "../../services";

interface IUserDetailsProps {
    readonly user: UserModel;
}

/** Defines the user component for viewing and modifying user details. */
export const UserDetails = ({ user }: IUserDetailsProps): React.JSX.Element => {
    const formService = useService<IFormService>(IFormService);
    const userService = useService<IUserService>(IUserService);

    const [currentErrors, setCurrentErrors] = useState<string>("");
    const [currentUser, setCurrentUser] = useState<UserModel>(user);
    const [savedSuccessfully, setSavedSuccessfully] = useState<boolean>(false);

    const [editableForm] = useState<IEditableForm<UserModel, any>>(formService.createEditableForm({
        data: currentUser,
        validate: (data) => { return data.validate() },
        save: async (data) => {
            const snapshot = data.getSnapshot();
            const response = await southCarolinaTabService.updateReportStatus(navTabService.currentReport.uniqueIdentifier, snapshot.status);

            if (!response.success && response.errors) {
                setCurrentErrors(response.error);
            }

            userService.setModel(data);
            setSavedSuccessfully(true);
            return response.success;
        }
    }));

    return (
        <CContainer>
            <CPage>
                <CPageHeader title={user.firstName} subtitle="View or edit the information for the user.">
                    <CButton 
                        id="page-header-users-new__button" 
                        disabled={currentUser.isNew() || editableForm.isSaving}
                        type="button" 
                        variant="secondary" 
                        onClick={() => editableForm.saveChanges()}
                    >
                        Save
                        {editableForm.isSaving && <CSpinner variant="secondary" size="sm" />}
                    </CButton>
                </CPageHeader>
                <CPageContent>
                    <CGrid>
                        {savedSuccessfully && (
                            <CGrid.Row>
                                <CAlert type="success" dismissible>The user has been successfully saved.</CAlert>
                            </CGrid.Row>
                        )}
                        <CGrid.Row>
                            <CGrid.Column>
                                <CFormControl label="First Name" labelFor="user-details__first-name" feedback={currentUser.errors.firstName} required>
                                    <CFormInput 
                                        id="user-details__first-name" 
                                        invalid={currentUser.hasError("firstName")}
                                        value={currentUser.firstName} 
                                        onChange={(newValue) => setCurrentUser(prev => prev.copy({ firstName: newValue }))} 
                                    />
                                </CFormControl>
                            </CGrid.Column>
                            <CGrid.Column>
                                <CFormControl label="Last Name" labelFor="user-details__last-name" feedback={currentUser.errors.lastName} required>
                                    <CFormInput 
                                        id="user-details__last-name" 
                                        invalid={currentUser.hasError("lastName")}
                                        value={currentUser.lastName} 
                                        onChange={(newValue) => setCurrentUser(prev => prev.copy({ lastName: newValue }))} 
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