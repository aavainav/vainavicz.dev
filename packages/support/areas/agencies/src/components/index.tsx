import React from "react";
import { IAgency } from "@api/ethos";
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

import { IAgencyService } from "../services";

export default function Agencies(): React.JSX.Element {
    const agencyService = useService<IAgencyService>(IAgencyService);
    const navigationService = useService<INavigationService>(INavigationService);

    const columns: Array<TableColumn<IAgency>> = [{
        title: "Ori",
        verticalAlign: "center",
        value: (agency) => agency.ori
    }];

    columns.push({
        title: "Name",
        verticalAlign: "center",
        value: (agency) => agency.name
    });
    
    columns.push({
        title: "Address",
        verticalAlign: "center",
        value: (agency) => agency.address1
    });

    columns.push({
        title: "City",
        verticalAlign: "center",
        value: (agency) => agency.city
    });

    columns.push({
        title: "State",
        verticalAlign: "center",
        value: (agency) => agency.state
    });

    columns.push({
        title: "Zip",
        verticalAlign: "center",
        value: (agency) => agency.zip
    });

    const table = useDataTable({
        columns: columns,
        orderBy: "name",
        getKey: agency => agency.ori,
        items: () => agencyService.getAgencies()
    });

    return (
        <CContainer>
            <CPage>
                <CPageHeader title="Agencies" subtitle="View or modify the following agencies.">
                    <CButton 
                        id="page-header-add-agency__button" 
                        type="button" 
                        variant="secondary" 
                        onClick={() => navigationService.navigateTo("/agency/new")}
                    >
                        <CIcon icon="plus-circle-dotted" size="sm" />
                        <span className="ms-2">Add Agency</span>
                    </CButton>
                </CPageHeader>
                <CPageContent>
                    <CGrid>
                        <CGrid.Row>
                            <CTable id="agencies-data-table" table={table}></CTable>
                        </CGrid.Row>
                    </CGrid>
                </CPageContent>
            </CPage>
        </CContainer>
    );
}