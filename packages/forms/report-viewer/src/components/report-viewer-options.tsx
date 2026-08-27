import React from "react";
import { FormModel, PageDefinition, PageModel } from "@forms/core";
import { FormFactory } from "../models/form-factory";

import AddNewPageButton from "./options/add-page-option";
import DayNightModeButton from "./options/day-night-mode-option";
import TicketBookButton from "./options/ticket-book-option";

interface IFormViewerOptionsProps<TForm extends FormModel> {
    readonly form: TForm;
    readonly formFactory: FormFactory<TForm>;
    onAddPage?: (pageDefinition: PageDefinition<PageModel>) => void;
}

export default function ReportViewerOptions<TForm extends FormModel>({ form, formFactory, onAddPage }: IFormViewerOptionsProps<TForm>): React.JSX.Element {
    return (
        <div id="report-viewer-options" className="position-fixed bottom-0 end-0 m-4">
            <TicketBookButton />
            <DayNightModeButton className="ms-2" />
            <AddNewPageButton form={form} formFactory={formFactory} onAddPage={onAddPage} />
        </div>
    );
}
