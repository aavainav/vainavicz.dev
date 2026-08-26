import React from "react";
import { FormModel, PageDefinition, PageModel } from "@forms/core";
import { FormFactory } from "../models/form-factory";

import AddNewPageButton from "./add-new-page-button";
import DayNightModeButton from "./day-night-mode-button";
import TicketBookButton from "./ticket-book-button";

interface IFormViewerOptionsProps<TForm extends FormModel> {
    readonly form: TForm;
    readonly formFactory: FormFactory<TForm>;
    onAddPage?: (pageDefinition: PageDefinition<PageModel>) => void;
}

export default function FormViewerOptions<TForm extends FormModel>({ form, formFactory, onAddPage }: IFormViewerOptionsProps<TForm>): React.JSX.Element {
    return (
        <div id="form-options" className="position-fixed bottom-0 end-0 m-4">
            <TicketBookButton />
            <DayNightModeButton className="ms-2" />
            <AddNewPageButton form={form} formFactory={formFactory} onAddPage={onAddPage} />
        </div>
    );
}
