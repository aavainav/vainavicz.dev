import React from "react";
import { useService } from "@common/react";
import { IFormCatalogService } from "@forms/catalog";
import { FAsyncLoader } from "@forms/core";

import { IInitialForm, ReportViewer } from "./report-viewer";
import { IFormDataContext, IFormRegistration, IReportViewerService } from "../services";
import { IFormReportIdentity, loadFormReport } from "../utils";

interface IReportViewerPanelResult {
    readonly forms: Array<IFormRegistration>;
    readonly initialForm?: IInitialForm;
}

interface IReportViewerPanelProps {
    /** The data context used to resolve which report to load, supplied directly by the host instead of being read from a router. */
    readonly context: IFormDataContext;
    /** Identifies a specific catalog form to load, for hosts that already know which form to render rather than resolving it from the loaded data. */
    readonly identity?: IFormReportIdentity;
}

/** A controlled, router-agnostic counterpart to `ReportViewerLoader` for hosts that resolve their own data context and want to embed the report viewer without adopting its router. */
export default function ReportViewerPanel({ context, identity }: IReportViewerPanelProps): React.JSX.Element {
    const reportViewerService = useService<IReportViewerService>(IReportViewerService);
    const formCatalogService = useService<IFormCatalogService>(IFormCatalogService);

    return (
        <FAsyncLoader<IReportViewerPanelResult> op={async () => {
            const [forms, initialForm] = await Promise.all([
                reportViewerService.getForms(),
                loadFormReport(reportViewerService, formCatalogService, context, identity)
            ]);
            return { forms, initialForm };
        }}>
            {(result) => (
                <ReportViewer forms={result.forms} initialForm={result.initialForm} />
            )}
        </FAsyncLoader>
    );
}
