import React from "react";
import { useParams, useSearchParams } from "react-router";
import { useService } from "@common/react";
import { FAsyncLoader } from "@forms/core";
import { IFormCatalogService } from "@forms/catalog";

import { IInitialForm, ReportViewer } from "./report-viewer";
import { IFormRegistration, IReportViewerService } from "../services";
import { loadFormReport } from "../utils/load-form-report";

interface IReportViewerLoaderResult {
    readonly forms: Array<IFormRegistration>;
    readonly initialForm?: IInitialForm;
}

export default function ReportViewerLoader(): React.JSX.Element {
    const reportViewerService = useService<IReportViewerService>(IReportViewerService);
    const formCatalogService = useService<IFormCatalogService>(IFormCatalogService);
    const params = useParams();
    const [searchParams] = useSearchParams();

    return (
        <FAsyncLoader<IReportViewerLoaderResult> op={async () => {
            const [forms, initialForm] = await Promise.all([
                reportViewerService.getForms(),
                loadFormReport(reportViewerService, formCatalogService, { params, searchParams })
            ]);
            return { forms, initialForm };
        }}>
            {(result) => (
                <ReportViewer forms={result.forms} initialForm={result.initialForm} />
            )}
        </FAsyncLoader>
    );
}
