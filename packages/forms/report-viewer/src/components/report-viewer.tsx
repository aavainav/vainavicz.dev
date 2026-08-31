import React, { useState } from "react";
import { Outlet } from "react-router";
import { FormModel } from "@forms/core";

import { IInitialForm } from "../services";
import ReportViewerOptions from "./report-viewer-options";

interface IReportViewerProps {
    readonly initialForm?: IInitialForm;
}

/** Defines the report viewer component, used to render a form into view from the form catalog. */
export const ReportViewer = ({ initialForm }: IReportViewerProps): React.JSX.Element => {
    const [form, setForm] = useState<FormModel | undefined>(initialForm?.form);

    return (
        <div id="report-viewer" className="d-flex flex-column">
            {initialForm && form
                ? <initialForm.Component form={form} onChange={setForm} />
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
