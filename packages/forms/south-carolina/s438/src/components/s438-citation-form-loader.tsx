import React from "react";
import { useParams, useSearchParams } from "react-router";
import { useService } from "@common/react";
import { FAsyncLoader } from "@forms/core";
import { IFormCatalogService } from "@forms/catalog";
import { IInitialForm, IReportViewerService, ReportViewer, loadFormReport } from "@forms/report-viewer";

const CATALOG_IDENTITY = { name: "S438 Citation Form", version: "1.0" };

export default function S438FormLoader(): React.JSX.Element {
    const reportViewerService = useService<IReportViewerService>(IReportViewerService);
    const formCatalogService = useService<IFormCatalogService>(IFormCatalogService);
    const params = useParams();
    const [searchParams] = useSearchParams();

    return (
        <FAsyncLoader<IInitialForm | undefined> op={() => loadFormReport(reportViewerService, formCatalogService, { params, searchParams }, CATALOG_IDENTITY)}>
            {(initialForm) => (
                <ReportViewer forms={[]} initialForm={initialForm} />
            )}
        </FAsyncLoader>
    );
}
