import React, { useState } from "react";
import { Outlet } from "react-router";
import { useService } from "@common/react";
import { FormModel } from "@forms/core";

import { ReportViewerOptions } from "./report-viewer-options";
import { IInitialForm, IReportViewerService } from "../services";

interface IReportViewerProps {
    readonly initialForm?: IInitialForm;
}

/** Defines the report viewer component, used to render a form into view from the form catalog. */
export const ReportViewer = ({ initialForm }: IReportViewerProps): React.JSX.Element => {
    const reportViewerService = useService<IReportViewerService>(IReportViewerService);
    const isReadOnly = reportViewerService.isReadOnly;

    const [form, setForm] = useState<FormModel | undefined>(() => isReadOnly ? initialForm?.form.setReadOnly() : initialForm?.form);

    return (
        <div id="report-viewer" className="d-flex flex-column">
            {initialForm && form
                ? <initialForm.Component form={form} onChange={isReadOnly ? undefined : setForm} isReadOnly={isReadOnly} />
                : <Outlet />}
            {initialForm && form && (
                <ReportViewerOptions
                    form={form}
                    formFactory={initialForm.formFactory}
                    onAddPage={pageDefinition => setForm(form.addPage(pageDefinition.createPage(form), pageDefinition))}
                />
            )}
        </div>
    );
}
