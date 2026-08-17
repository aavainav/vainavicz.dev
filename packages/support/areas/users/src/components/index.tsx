import React from "react";
import { useService } from "@common/react";

import { CContainer } from "@common/ui/dist/components/container";
import { CGrid } from "@common/ui/dist/components/grid";
import { CPage } from "@common/ui/dist/components/page";
import { CPageContent } from "@common/ui/dist/components/page/page-content";
import { CPageHeader } from "@common/ui/dist/components/page/page-header";
import { useDataTable, CTable } from "@common/ui/dist/components/table";

import { IUserService } from "../services";

/** Defines the overview component for showing users. */
export default function UsersOverview(): React.JSX.Element {
    const userService = useService<IUserService>(IUserService);

    const table = useDataTable({
        columns: [{ 
            width: "100%",
            verticalAlign: "center",
            pointer: true,
            value: (user) => user.firstName
        }],
        orderBy: "description",
        getKey: user => user.id,
        items: userService.getUsers()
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