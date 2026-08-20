import React from "react";
import { ICodeList } from "@api/ethos";
import { useService } from "@common/react";

import { CContainer } from "@common/ui/dist/components/container";
import { CGrid } from "@common/ui/dist/components/grid";
import { CPage } from "@common/ui/dist/components/page";
import { CPageContent } from "@common/ui/dist/components/page/page-content";
import { CPageHeader } from "@common/ui/dist/components/page/page-header";
import { useDataTable, CTable, TableColumn } from "@common/ui/dist/components/table";

import { ICodeListService } from "../services";

/** Defines the overview component for showing code lists. */
export default function CodeLists(): React.JSX.Element {
    const codeListService = useService<ICodeListService>(ICodeListService);

    const columns: Array<TableColumn<ICodeList>> = [{
        title: "Id",
        verticalAlign: "center",
        value: (codeList) => codeList.id.toString()
    }];

    columns.push({
        title: "Name",
        verticalAlign: "center",
        value: (codeList) => codeList.name
    });

    columns.push({
        title: "Description",
        verticalAlign: "center",
        value: (codeList) => codeList.description
    });

    const table = useDataTable({
        columns: columns,
        orderBy: "name",
        getKey: user => user.id,
        items: () => codeListService.getCodeLists()
    });

    return (
        <CContainer>
            <CPage>
                <CPageHeader title="Code Lists" subtitle="View or modify the following code lists." />
                <CPageContent>
                    <CGrid>
                        <CGrid.Row>
                            <CTable id="code-lists-data-table" table={table}></CTable>
                        </CGrid.Row>
                    </CGrid>
                </CPageContent>
            </CPage>
        </CContainer>
    );
}