import React from "react";
import { useService } from "@common/react";

import { CAsyncLoader } from "@common/ui/dist/components/async-loader";
import { CContainer } from "@common/ui/dist/components/container";
import { CGrid } from "@common/ui/dist/components/grid";
import { CPage } from "@common/ui/dist/components/page";
import { CPageContent } from "@common/ui/dist/components/page/page-content";
import { CPageHeader } from "@common/ui/dist/components/page/page-header";

import { DataEntryFormPreview } from "./form";
import { IDataEntryForm } from "../models";
import { IDataEntryService } from "../services";

/** Defines the component that displays the forms assigned to the agency the logged in user may enter data into. */
export default function DataEntry(): React.JSX.Element {
    const dataEntryService = useService<IDataEntryService>(IDataEntryService);

    return (
        <CContainer>
            <CPage>
                <CPageHeader title="Data Entry" subtitle="Enter data into one of the forms assigned to your agency."></CPageHeader>
                <CPageContent>
                    <CGrid>
                        <CGrid.Row>
                            <CAsyncLoader op={() => dataEntryService.getForms()}>
                                {(forms: Array<IDataEntryForm>) => (
                                    <>
                                        {forms && forms.length > 0 ? (
                                            forms.map(form => {
                                                return (
                                                    <CGrid.Column key={form.formConfigurationId}>
                                                        <DataEntryFormPreview form={form} />
                                                    </CGrid.Column>
                                                );
                                            })
                                        ) : (
                                            <div>No forms are assigned to your agency.</div>
                                        )}
                                    </>
                                )}
                            </CAsyncLoader>
                        </CGrid.Row>
                    </CGrid>
                </CPageContent>
            </CPage>
        </CContainer>
    );
}
