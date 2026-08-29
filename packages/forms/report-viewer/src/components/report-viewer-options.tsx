import React from "react";
import { FormFactory, FormModel, PageDefinition, PageModel } from "@forms/core";

import { DayNightModeOption, TicketBookOption } from "./options";

interface IFormViewerOptionsProps<TForm extends FormModel> {
    readonly form: TForm;
    readonly formFactory: FormFactory<TForm>;
    onAddPage?: (pageDefinition: PageDefinition<PageModel>) => void;
}

export default function ReportViewerOptions<TForm extends FormModel>({ form, formFactory, onAddPage }: IFormViewerOptionsProps<TForm>): React.JSX.Element {
    return (
        <div id="report-viewer-options" className="position-fixed bottom-0 end-0 m-4">
            <TicketBookOption />
            <DayNightModeOption className="ms-2" />
        </div>
    );
}
