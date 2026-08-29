import React from "react";
import { FormFactory, FormModel, PageDefinition, PageModel } from "@forms/core";

import { DayNightModeOption, ValidateOption } from "./options";

interface IFormViewerOptionsProps<TForm extends FormModel> {
    readonly form: TForm;
    readonly formFactory: FormFactory<TForm>;
    onAddPage?: (pageDefinition: PageDefinition<PageModel>) => void;
}

export default function ReportViewerOptions<TForm extends FormModel>({ form, formFactory, onAddPage }: IFormViewerOptionsProps<TForm>): React.JSX.Element {
    return (
        <div id="report-viewer-options" className="d-flex position-fixed bottom-0 end-0 m-4">
            <ValidateOption form={form} />
            <div className="ms-2">
                <DayNightModeOption />
            </div>
        </div>
    );
}