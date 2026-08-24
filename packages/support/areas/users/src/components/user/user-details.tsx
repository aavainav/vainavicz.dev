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

import { UserModel } from "../../models";
import { IUserService } from "../../services";

interface IUserDetailsProps {
    readonly user: UserModel;
}

/** Defines the user component for viewing and modifying user details. */
export const UserDetails = ({ user }: IUserDetailsProps): React.JSX.Element => {
    const userService = useService<IUserService>(IUserService);

    const [currentError, setCurrentError] = useState<string>("");
    const [savedSuccessfully, setSavedSuccessfully] = useState<boolean>(false);

    const { form: userForm, data: currentModel } = useEditableForm<UserModel, boolean>(() => ({
        data: user,
        validate: (data) => toValidateResult(data.validate()),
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

    if (!userForm || !currentModel) {
        return (<div>loading</div>);
    }

    return (
        <CContainer>
            <CPage>
                <CPageHeader title="User Details" subtitle="Create or edit the following user details." borderVisibility="visible">
                    <CButton 
                        id="page-header-users-new__button" 
                        disabled={currentModel.isNew() || userForm.isSaving}
                        type="button" 
                        variant="secondary" 
                        onClick={() => userForm.saveChanges()}
                    >
                        Save
                        {userForm.isSaving && <CSpinner variant="secondary" size="sm" />}
                    </CButton>
                    <CButton 
                        id="page-header-users-cancel__button" 
                        disabled={currentModel.isNew() || userForm.isSaving}
                        type="button" 
                        variant="outline-secondary" 
                        onClick={() => userForm.close("/users", /*discardChanges */ true)}
                    >
                        Cancel
                    </CButton>
                </CPageHeader>
                <CPageContent>
                    {!savedSuccessfully && currentError.length > 0 && (
                        <CAlert type="danger" dismissible>{currentError}</CAlert>
                    )}
                    {savedSuccessfully && (
                        <CAlert type="success" dismissible>The user has been successfully saved.</CAlert>
                    )}
                    <CCard>
                        <CCard.Header>
                            <h5 className="m-0">User info</h5>
                        </CCard.Header> 
                        <CCard.Body>
                            <CGrid>
                                <CGrid.Row>
                                    <CGrid.Column>
                                        <CFormControl label="Username" labelFor="user-details__username" feedback={currentModel.errors.userName} required>
                                            <CFormInput 
                                                id="user-details__username" 
                                                invalid={currentModel.hasError("userName")}
                                                value={currentModel.userName} 
                                                onChange={(newValue) => userForm.update({ userName: newValue })} 
                                            />
                                        </CFormControl>
                                    </CGrid.Column>
                                    <CGrid.Column>
                                        <CFormControl label="Email Address" labelFor="user-details__email-address" feedback={currentModel.errors.email} required>
                                            <CFormInput 
                                                id="user-details__email-address" 
                                                invalid={currentModel.hasError("email")}
                                                value={currentModel.email} 
                                                onChange={(newValue) => userForm.update({ email: newValue })} 
                                            />
                                        </CFormControl>
                                    </CGrid.Column>
                                </CGrid.Row>
                                <CGrid.Row>
                                    <CGrid.Column>
                                        <CFormControl label="First Name" labelFor="user-details__first-name" feedback={currentModel.errors.firstName} required>
                                            <CFormInput 
                                                id="user-details__first-name" 
                                                invalid={currentModel.hasError("firstName")}
                                                value={currentModel.firstName} 
                                                onChange={(newValue) => userForm.update({ firstName: newValue })} 
                                            />
                                        </CFormControl>
                                    </CGrid.Column>
                                    <CGrid.Column>
                                        <CFormControl label="Middle Name" labelFor="user-details__middle-name" feedback={currentModel.errors.middleName}>
                                            <CFormInput 
                                                id="user-details__middle-name" 
                                                invalid={currentModel.hasError("middleName")}
                                                value={currentModel.middleName} 
                                                onChange={(newValue) => userForm.update({ middleName: newValue })} 
                                            />
                                        </CFormControl>
                                    </CGrid.Column>
                                    <CGrid.Column>
                                        <CFormControl label="Last Name" labelFor="user-details__last-name" feedback={currentModel.errors.lastName} required>
                                            <CFormInput 
                                                id="user-details__last-name" 
                                                invalid={currentModel.hasError("lastName")}
                                                value={currentModel.lastName} 
                                                onChange={(newValue) => userForm.update({ lastName: newValue })} 
                                            />
                                        </CFormControl>
                                    </CGrid.Column>
                                    <CGrid.Column>
                                        <CFormControl label="Suffix" labelFor="user-details__suffix" feedback={currentModel.errors.suffix}>
                                            <CFormInput 
                                                id="user-details__suffix" 
                                                invalid={currentModel.hasError("suffix")}
                                                value={currentModel.suffix} 
                                                onChange={(newValue) => userForm.update({ suffix: newValue })} 
                                            />
                                        </CFormControl>
                                    </CGrid.Column>
                                </CGrid.Row>
                                <CGrid.Row>
                                    <CGrid.Column>
                                        <CFormControl label="Officer ID" labelFor="user-details__officer-id" feedback={currentModel.errors.officerId}>
                                            <CFormInput 
                                                id="user-details__officer-id" 
                                                invalid={currentModel.hasError("officerId")}
                                                value={currentModel.officerId} 
                                                onChange={(newValue) => userForm.update({ officerId: newValue })} 
                                            />
                                        </CFormControl>
                                    </CGrid.Column>
                                    <CGrid.Column>
                                        <CFormControl label="Phone #" labelFor="user-details__phone-number" feedback={currentModel.errors.phone}>
                                            <CFormInput 
                                                id="user-details__phone-number" 
                                                invalid={currentModel.hasError("phone")}
                                                value={currentModel.phone} 
                                                onChange={(newValue) => userForm.update({ phone: newValue })} 
                                            />
                                        </CFormControl>
                                    </CGrid.Column>
                                    <CGrid.Column></CGrid.Column>
                                    <CGrid.Column></CGrid.Column>
                                </CGrid.Row>
                            </CGrid>
                            </CCard.Body>
                    </CCard>
                </CPageContent>
            </CPage>
        </CContainer>
    );
}