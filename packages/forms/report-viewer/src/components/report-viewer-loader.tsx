import React from "react";
import { useService } from "@common/react";
import { FAsyncLoader } from "@forms/core";
import { IFormCatalogService } from "@forms/catalog";

import { IInitialForm, ReportViewer } from "./report-viewer";
import { IFormRegistration, IReportViewerService } from "../services";

interface IReportViewerLoaderResult {
    readonly forms: Array<IFormRegistration>;
    readonly initialForm?: IInitialForm;
}

export default function ReportViewerLoader(): React.JSX.Element {
    const reportViewerService = useService<IReportViewerService>(IReportViewerService);
    const formCatalogService = useService<IFormCatalogService>(IFormCatalogService);

    const loadInitialForm = async (): Promise<IInitialForm | undefined> => {
        /* const data = await reportViewerService.getInitialData();
        if (!data) {
            return undefined;
        } */

        const catalogItem = await formCatalogService.get("S438 Citation Form");
        const Component = await catalogItem.component();
        const formFactory = new catalogItem.formFactory();
        const form = await formFactory.createForm().initialize();

        return { form, formFactory, Component };
    };

    return (
        <FAsyncLoader<IReportViewerLoaderResult> op={async () => {
            const [forms, initialForm] = await Promise.all([reportViewerService.getForms(), loadInitialForm()]);
            return { forms, initialForm };
        }}>
            {(result) => (
                <ReportViewer forms={result.forms} initialForm={result.initialForm} />
            )}
        </FAsyncLoader>
    );
}
