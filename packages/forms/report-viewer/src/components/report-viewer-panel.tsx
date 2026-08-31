import React, { useState } from "react";
import { useService } from "@common/react";
import { FAsyncLoader, FormModel, IReportViewerData } from "@forms/core";

import { IFormReportIdentity, IInitialForm, IReportViewerService } from "../services";

import "@forms/core/theme/_main.scss";

export interface IReportViewerPanelOptions extends IFormReportIdentity {
    /** When true, every field on the form is disabled and its editing affordances (add/delete page, drag-and-drop import) are not offered. */
    readonly isReadOnly?: boolean;
}

interface IReportViewerFormProps {
    readonly initialForm: IInitialForm; 
    /** An indicator to display the form in read only status, which only displays the form with the loaded data and cannot be edited. */
    readonly isReadOnly?: boolean
}

interface IReportViewerPanelProps {
    /** Report data the host has already resolved and mapped into the shape the target catalog form expects. */
    readonly data: IReportViewerData | undefined;
    readonly options?: IReportViewerPanelOptions;
}

function ReportViewerForm({ initialForm, isReadOnly }: IReportViewerFormProps): React.JSX.Element {
    const [form, setForm] = useState<FormModel>(() => isReadOnly ? initialForm.form.setReadOnly() : initialForm.form);

    return <initialForm.Component form={form} onChange={isReadOnly ? undefined : setForm} isReadOnly={!!isReadOnly} />;
}

/** A data-driven, router-agnostic report viewer for hosts that have already resolved and mapped their own report data and just want to mount the matching catalog form. */
export default function ReportViewerPanel({ data, options }: IReportViewerPanelProps): React.JSX.Element {
    const reportViewerService = useService<IReportViewerService>(IReportViewerService);

    const isReadOnly = options?.isReadOnly ?? reportViewerService.isReadOnly;

    return (
        <FAsyncLoader<IInitialForm | undefined> op={() => reportViewerService.loadForm(data, options)}>
            {(initialForm) => initialForm && <ReportViewerForm initialForm={initialForm} isReadOnly={isReadOnly} />}
        </FAsyncLoader>
    );
}