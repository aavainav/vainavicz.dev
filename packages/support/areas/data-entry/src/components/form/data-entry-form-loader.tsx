import React from "react";
import { useParams } from "react-router";
import { useService } from "@common/react";
import { ReportViewerPanel } from "@forms/report-viewer";

import { CAlert } from "@common/ui/dist/components/alert";
import { CAsyncLoader } from "@common/ui/dist/components/async-loader";
import { CPage } from "@common/ui/dist/components/page";
import { CPageContent } from "@common/ui/dist/components/page/page-content";
import { CPageHeader } from "@common/ui/dist/components/page/page-header";

import { IDataEntryForm } from "../../models";
import { IDataEntryService } from "../../services";

/** Defines the component that mounts a blank, editable catalog form for the form configuration being entered. */
export const DataEntryFormLoader = (): React.JSX.Element => {
    const dataEntryService = useService<IDataEntryService>(IDataEntryService);
    const { formConfigurationId } = useParams();

    return (
        <CPage>
            <CPageHeader title="Data Entry" subtitle="Enter the details for the form below." borderVisibility="visible" />
            <CPageContent>
                <CAsyncLoader op={() => dataEntryService.getForm(Number(formConfigurationId))}>
                    {(form: IDataEntryForm) => form && (
                        form.catalogItem ? (
                            // no data is handed over, so the catalog form is mounted blank for the user to fill in
                            <ReportViewerPanel
                                data={undefined}
                                options={{
                                    name: form.catalogItem.name,
                                    version: form.catalogItem.version,
                                    isReadOnly: false,
                                    showOptions: true
                                }} />
                        ) : (
                            <CAlert type="warning">No data entry form is available for this configuration.</CAlert>
                        )
                    )}
                </CAsyncLoader>
            </CPageContent>
        </CPage>
    );
}
