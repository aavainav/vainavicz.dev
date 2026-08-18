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

    const [currentError, setCurrentError] = useState<string>("");
    const [currentUser, setCurrentUser] = useState<UserModel>(user);
    const [savedSuccessfully, setSavedSuccessfully] = useState<boolean>(false);

    const [editableForm] = useState<IEditableForm<UserModel, any>>(formService.createEditableForm({
        data: currentUser,
        validate: (data) => { return data.validate() },
        save: async (data) => {
            const snapshot = data.getSnapshot();
            const result = await userService.saveUser({
                // TODO: need to look into this id field.
                id: 0,
                additionalInfo: snapshot.additionalInfo,
                agencies: snapshot.agencies,
                badgeId: snapshot.badgeId,
                disabled: snapshot.disabled,
                email: snapshot.email,
                externalUserId: snapshot.externalUserId,
                firstName: snapshot.firstName,
                fullName: snapshot.fullName,
                lastName: snapshot.lastName,
                officerId: snapshot.officerId,
                phone: snapshot.phone,
                roles: snapshot.roles,
                status: snapshot.status,
                userName: snapshot.userName
            });

            if (!result) {
                setCurrentError("There was an issue saving the user details. Try again later.");
                setSavedSuccessfully(false);
                return result;
            }

            userService.setUser(data);
            setSavedSuccessfully(true);
            return result;
        }
    }));

    return (
        <CContainer>
            <CPage>
                <CPageHeader title={`${currentUser.isNew() ? "Create" : "Edit"} User`} subtitle="Create or edit the following user details.">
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
                    <CButton 
                        id="page-header-users-cancel__button" 
                        disabled={currentUser.isNew() || editableForm.isSaving}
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