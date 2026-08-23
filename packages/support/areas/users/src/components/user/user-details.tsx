import React, { useEffect, useState, useSyncExternalStore } from "react";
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
    const [savedSuccessfully, setSavedSuccessfully] = useState<boolean>(false);

    const [editableForm] = useState<IEditableForm<UserModel, any>>(() => formService.createEditableForm({
        data: user,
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

    const currentUser = useSyncExternalStore<UserModel>(editableForm.subscribe, editableForm.getSnapshot);

    useEffect(() => {
        return () => editableForm.dispose();
    }, [editableForm]);

    return (
        <CContainer>
            <CPage>
                <CPageHeader title="User Details" subtitle="Create or edit the following user details." borderVisibility="visible">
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
                                        <CFormControl label="Username" labelFor="user-details__username" feedback={currentUser.errors.userName} required>
                                            <CFormInput 
                                                id="user-details__username" 
                                                invalid={currentUser.hasError("userName")}
                                                value={currentUser.userName} 
                                                onChange={(newValue) => editableForm.update({ userName: newValue })} 
                                            />
                                        </CFormControl>
                                    </CGrid.Column>
                                    <CGrid.Column>
                                        <CFormControl label="Email Address" labelFor="user-details__email-address" feedback={currentUser.errors.email} required>
                                            <CFormInput 
                                                id="user-details__email-address" 
                                                invalid={currentUser.hasError("email")}
                                                value={currentUser.email} 
                                                onChange={(newValue) => editableForm.update({ email: newValue })} 
                                            />
                                        </CFormControl>
                                    </CGrid.Column>
                                </CGrid.Row>
                                <CGrid.Row>
                                    <CGrid.Column>
                                        <CFormControl label="First Name" labelFor="user-details__first-name" feedback={currentUser.errors.firstName} required>
                                            <CFormInput 
                                                id="user-details__first-name" 
                                                invalid={currentUser.hasError("firstName")}
                                                value={currentUser.firstName} 
                                                onChange={(newValue) => editableForm.update({ firstName: newValue })} 
                                            />
                                        </CFormControl>
                                    </CGrid.Column>
                                    <CGrid.Column>
                                        <CFormControl label="Middle Name" labelFor="user-details__middle-name" feedback={currentUser.errors.middleName}>
                                            <CFormInput 
                                                id="user-details__middle-name" 
                                                invalid={currentUser.hasError("middleName")}
                                                value={currentUser.middleName} 
                                                onChange={(newValue) => editableForm.update({ middleName: newValue })} 
                                            />
                                        </CFormControl>
                                    </CGrid.Column>
                                    <CGrid.Column>
                                        <CFormControl label="Last Name" labelFor="user-details__last-name" feedback={currentUser.errors.lastName} required>
                                            <CFormInput 
                                                id="user-details__last-name" 
                                                invalid={currentUser.hasError("lastName")}
                                                value={currentUser.lastName} 
                                                onChange={(newValue) => editableForm.update({ lastName: newValue })} 
                                            />
                                        </CFormControl>
                                    </CGrid.Column>
                                    <CGrid.Column>
                                        <CFormControl label="Suffix" labelFor="user-details__suffix" feedback={currentUser.errors.suffix}>
                                            <CFormInput 
                                                id="user-details__suffix" 
                                                invalid={currentUser.hasError("suffix")}
                                                value={currentUser.suffix} 
                                                onChange={(newValue) => editableForm.update({ suffix: newValue })} 
                                            />
                                        </CFormControl>
                                    </CGrid.Column>
                                </CGrid.Row>
                                <CGrid.Row>
                                    <CGrid.Column>
                                        <CFormControl label="Officer ID" labelFor="user-details__officer-id" feedback={currentUser.errors.officerId}>
                                            <CFormInput 
                                                id="user-details__officer-id" 
                                                invalid={currentUser.hasError("officerId")}
                                                value={currentUser.officerId} 
                                                onChange={(newValue) => editableForm.update({ officerId: newValue })} 
                                            />
                                        </CFormControl>
                                    </CGrid.Column>
                                    <CGrid.Column>
                                        <CFormControl label="Phone #" labelFor="user-details__phone-number" feedback={currentUser.errors.phone}>
                                            <CFormInput 
                                                id="user-details__phone-number" 
                                                invalid={currentUser.hasError("phone")}
                                                value={currentUser.phone} 
                                                onChange={(newValue) => editableForm.update({ phone: newValue })} 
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