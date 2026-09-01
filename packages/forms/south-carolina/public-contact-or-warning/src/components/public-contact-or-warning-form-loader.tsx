import React from "react";
import { useParams, useSearchParams } from "react-router";
import { useService } from "@common/react";
import { FAsyncLoader } from "@forms/core";
import { IInitialForm, IReportViewerService, ReportViewer } from "@forms/report-viewer";

const CATALOG_IDENTITY = { name: "SC Form 432 - Public Contact / Warning", version: "1.0" };

/** Defines the public contact/warning form loader. */
export default function PublicContactOrWarningFormLoader(): React.JSX.Element {
    const reportViewerService = useService<IReportViewerService>(IReportViewerService);
    
    const params = useParams();
    const [searchParams] = useSearchParams();

    return (
        <FAsyncLoader<IInitialForm | undefined> op={() => reportViewerService.loadFormReport({ params, searchParams }, CATALOG_IDENTITY)}>
            {(initialForm) => (
                <ReportViewer initialForm={initialForm} />
            )}
        </FAsyncLoader>
    );
}
