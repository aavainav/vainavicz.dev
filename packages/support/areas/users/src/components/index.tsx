import React from "react";
import { IUser } from "@api/ethos";
import { useService } from "@common/react";

import { CContainer } from "@common/ui/dist/components/container";
import { CGrid } from "@common/ui/dist/components/grid";
import { CPage } from "@common/ui/dist/components/page";
import { CPageContent } from "@common/ui/dist/components/page/page-content";
import { CPageHeader } from "@common/ui/dist/components/page/page-header";
import { useDataTable, CTable, TableColumn } from "@common/ui/dist/components/table";

import { IUserService } from "../services";

/** Defines the overview component for showing users. */
export default function UsersOverview(): React.JSX.Element {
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
                <CPageHeader title="Users" subtitle="View or modify the following user configurations." />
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