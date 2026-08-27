import React, { ComponentType, useState } from "react";
import { Outlet } from "react-router";
import { FormFactory, FormModel } from "@forms/core";
import { IFormComponentProps } from "@forms/catalog";

import { IFormRegistration } from "../services";
import ReportViewerOptions from "./report-viewer-options";

/** Describes a form resolved from the form catalog and ready to render. */
export interface IInitialForm {
    readonly form: FormModel;
    readonly formFactory: FormFactory;
    readonly Component: ComponentType<IFormComponentProps>;
}

interface IReportViewerProps {
    readonly forms: Array<IFormRegistration>;
    readonly initialForm?: IInitialForm;
}

export const ReportViewer = ({ forms, initialForm }: IReportViewerProps): React.JSX.Element => {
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
