import React, { useState } from "react";
import { useService } from "@common/react";
import { IFormCatalogService } from "@forms/catalog";
import { FAsyncLoader, FormModel, IReportViewerData } from "@forms/core";

import { IInitialForm } from "./report-viewer";
import { IFormReportIdentity, loadForm } from "../utils";

import "@forms/core/theme/_main.scss";

export interface IReportViewerPanelOptions extends IFormReportIdentity {
    /** When true, the form is rendered without wiring up local change handling. */
    readonly readOnly?: boolean;
}

interface IReportViewerPanelProps {
    /** Report data the host has already resolved and mapped into the shape the target catalog form expects. */
    readonly data: IReportViewerData | undefined;
    readonly options?: IReportViewerPanelOptions;
}

/** A data-driven, router-agnostic report viewer for hosts that have already resolved and mapped their own report data and just want to mount the matching catalog form. */
export default function ReportViewerPanel({ data, options }: IReportViewerPanelProps): React.JSX.Element {
    const formCatalogService = useService<IFormCatalogService>(IFormCatalogService);

    return (
        <FAsyncLoader<IInitialForm | undefined> op={() => loadForm(formCatalogService, data, options)}>
            {(initialForm) => initialForm && <ReportViewerForm initialForm={initialForm} readOnly={options?.readOnly} />}
        </FAsyncLoader>
    );
}

function ReportViewerForm({ initialForm, readOnly }: { initialForm: IInitialForm; readOnly?: boolean }): React.JSX.Element {
    const [form, setForm] = useState<FormModel>(initialForm.form);

    return <initialForm.Component form={form} onChange={readOnly ? undefined : setForm} />;
}
