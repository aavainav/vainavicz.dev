import React, { useState } from "react";

import { CContainer } from "@common/ui/dist/components/container";
import { CFormControl } from "@common/ui/dist/components/form-control";
import { CFormInput } from "@common/ui/dist/components/form-input";
import { CGrid } from "@common/ui/dist/components/grid";
import { CPage } from "@common/ui/dist/components/page";
import { CPageContent } from "@common/ui/dist/components/page/page-content";
import { CPageHeader } from "@common/ui/dist/components/page/page-header";

import { UserModel } from "../../models";

interface IUserDetailsProps {
    readonly user: UserModel;
}

/** Defines the user component for viewing and modifying user details. */
export const UserDetails = ({ user }: IUserDetailsProps): React.JSX.Element => {
    const [currentModel, setCurrentModel] = useState<UserModel>(user);

    return (
        <CContainer>
            <CPage>
                <CPageHeader title={user.firstName} subtitle="View or edit the information for the user.">
                    
                </CPageHeader>
                <CPageContent>
                    <CGrid>
                        <CGrid.Row>
                            <CGrid.Column>
                                <CFormControl label="First Name" labelFor="user-details__first-name" feedback={currentModel.errors.firstName} required>
                                    <CFormInput 
                                        id="user-details__first-name" 
                                        invalid={currentModel.hasError("firstName")}
                                        value={currentModel.firstName} 
                                        onChange={(newValue) => setCurrentModel(prev => prev.copy({ firstName: newValue }))} 
                                    />
                                </CFormControl>
                            </CGrid.Column>
                            <CGrid.Column>
                                <CFormControl label="Last Name" labelFor="user-details__last-name" feedback={currentModel.errors.lastName} required>
                                    <CFormInput 
                                        id="user-details__last-name" 
                                        invalid={currentModel.hasError("lastName")}
                                        value={currentModel.lastName} 
                                        onChange={(newValue) => setCurrentModel(prev => prev.copy({ lastName: newValue }))} 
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