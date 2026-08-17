import React from "react";

import { CContainer } from "@common/ui/dist/components/container";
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

    return (
        <CContainer>
            <CPage>
                <CPageHeader title={user.firstName} subtitle="View or edit the information for the user." />
                <CPageContent>
                    <CGrid>
                        <CGrid.Row>
                        </CGrid.Row>
                    </CGrid>
                </CPageContent>
            </CPage>
        </CContainer>
    );
}