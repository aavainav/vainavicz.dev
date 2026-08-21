import React from "react";
import { IUser } from "@api/ethos";
import { useService } from "@common/react";
import { INavigationService } from "@support/workbench";

import { CButton } from "@common/ui/dist/components/button";
import { CContainer } from "@common/ui/dist/components/container";
import { CGrid } from "@common/ui/dist/components/grid";
import { CIcon } from "@common/ui/dist/components/icon";
import { CPage } from "@common/ui/dist/components/page";
import { CPageContent } from "@common/ui/dist/components/page/page-content";
import { CPageHeader } from "@common/ui/dist/components/page/page-header";
import { useDataTable, CTable, TableColumn } from "@common/ui/dist/components/table";

import { IUserService } from "../services";

/** Defines the overview component for showing users. */
export default function Users(): React.JSX.Element {
    const navigationService = useService<INavigationService>(INavigationService);
    const userService = useService<IUserService>(IUserService);

    const columns: Array<TableColumn<IUser>> = [{
        title: "First Name",
        verticalAlign: "center",
        value: (user) => user.firstName
    }];

    columns.push({
        title: "Last Name",
        verticalAlign: "center",
        value: (user) => user.lastName
    });

    const table = useDataTable({
        columns: columns,
        orderBy: "firstName",
        getKey: user => user.id,
        items: () => userService.getUsers()
    });

    return (
        <CContainer>
            <CPage>
                <CPageHeader title="Users" subtitle="View or modify the following user configurations.">
                    <CButton 
                        id="page-header-add-user__button" 
                        type="button" 
                        variant="secondary" 
                        onClick={() => navigationService.navigateTo("/user/new")}
                    >
                        <CIcon icon="plus-circle-dotted" size="sm" />
                        <span className="ms-2">Add User</span>
                    </CButton>
                </CPageHeader>
                <CPageContent>
                    <CGrid>
                        <CGrid.Row>
                            <CTable id="users-data-table" table={table}></CTable>
                        </CGrid.Row>
                    </CGrid>
                </CPageContent>
            </CPage>
        </CContainer>
    );
}