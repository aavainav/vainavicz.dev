import React from "react";
import { useParams, useSearchParams } from "react-router";
import { useService } from "@common/react";
import { FAsyncLoader } from "@forms/core";

import { ReportViewer } from "./report-viewer";
import { IFormRegistration, IInitialForm, IReportViewerService } from "../services";

interface IReportViewerLoaderResult {
    readonly forms: Array<IFormRegistration>;
    readonly initialForm?: IInitialForm;
}

/** Defines the report viewer loader. This is used to load report data, if any, before mounting the report viewer. */
export default function ReportViewerLoader(): React.JSX.Element {
     const params = useParams();
    const [searchParams] = useSearchParams();

    const reportViewerService = useService<IReportViewerService>(IReportViewerService);

    return (
        <FAsyncLoader<IReportViewerLoaderResult> op={async () => {
            const [forms, initialForm] = await Promise.all([
                reportViewerService.getForms(),
                reportViewerService.loadFormReport({ params, searchParams })
            ]);
            return { forms, initialForm };
        }}>
            {(result) => (
                <ReportViewer initialForm={result.initialForm} />
            )}
        </FAsyncLoader>
    );
}
