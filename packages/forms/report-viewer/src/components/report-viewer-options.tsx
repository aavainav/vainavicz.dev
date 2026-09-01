import React from "react";
import { FormFactory, FormModel, PageDefinition, PageModel } from "@forms/core";

import { DayNightModeOption, ValidateOption } from "./options";

interface IFormViewerOptionsProps<TForm extends FormModel> {
    readonly form: TForm;
    readonly formFactory: FormFactory<TForm>;
    onAddPage?: (pageDefinition: PageDefinition<PageModel>) => void;
    onChange?: (form: TForm) => void;
}

/** Defines a collection of functionality options rendered at the bottom of the report viewer. */
export const ReportViewerOptions = <TForm extends FormModel>({ form, onChange }: IFormViewerOptionsProps<TForm>): React.JSX.Element => {
    return (
        <div id="report-viewer-options" className="d-flex position-fixed bottom-0 end-0 m-4">
            <ValidateOption form={form} onChange={onChange} />
            <div className="ms-2">
                <DayNightModeOption />
            </div>
        </div>
    );
}