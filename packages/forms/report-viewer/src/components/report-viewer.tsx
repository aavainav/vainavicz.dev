import React, { useState } from "react";
import { Outlet } from "react-router";
import { useService } from "@common/react";
import { FormModel } from "@forms/core";

import { ModalManager } from "./modal";
import { ReportViewerOptions } from "./report-viewer-options";
import { IInitialForm, IModalService, IReportViewerService } from "../services";

interface IReportViewerProps {
    readonly initialForm?: IInitialForm;
}

/** Defines the report viewer component, used to render a form into view from the form catalog. */
export const ReportViewer = ({ initialForm }: IReportViewerProps): React.JSX.Element => {
    const modalService = useService<IModalService>(IModalService);
    const reportViewerService = useService<IReportViewerService>(IReportViewerService);

    const isReadOnly = reportViewerService.isReadOnly;

    const [form, setForm] = useState<FormModel | undefined>(() => isReadOnly ? initialForm?.form.setReadOnly() : initialForm?.form);

    const confirmDeletePage = () => new Promise<boolean>(resolve => 
        modalService.showConfirmModal({
            message: "Are you sure you want to delete this page?",
            onCancel: async () => resolve(false),
            onConfirm: async () => resolve(true)
    }));

    return (
        <div id="report-viewer" className="d-flex flex-column">
            {initialForm && form
                ? <initialForm.Component 
                    form={form} 
                    isReadOnly={isReadOnly}
                    confirmDeletePage={confirmDeletePage}
                    onChange={isReadOnly ? undefined : setForm} 
                />
                : <Outlet />}
            {initialForm && form && (
                <ReportViewerOptions
                    form={form}
                    formFactory={initialForm.formFactory}
                    onAddPage={pageDefinition => setForm(form.addPage(pageDefinition.createPage(form), pageDefinition))}
                    onChange={setForm}
                />
            )}
            <ModalManager />
        </div>
    );
}
