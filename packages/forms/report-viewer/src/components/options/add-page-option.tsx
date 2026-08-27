import React from "react";
import { FormModel, PageDefinition, PageModel } from "@forms/core";
import { FormFactory } from "../../models/form-factory";

interface IAddNewPageButtonProps<TForm extends FormModel> {
    readonly form: TForm;
    readonly formFactory: FormFactory<TForm>;
    onAddPage?: (pageDefinition: PageDefinition<PageModel>) => void;
}

export default function AddNewPageButton<TForm extends FormModel>({ formFactory, onAddPage }: IAddNewPageButtonProps<TForm>): React.JSX.Element {
    const pageTypes = Array.from(formFactory.getPageTypes());

    return (
        <div id="add-new-page-button" className="dropup">
            <button type="button" className="btn btn-light" data-bs-toggle="dropdown" aria-expanded="false">
                <i className="bi bi-plus" /> Add Page
            </button>
            <ul className="dropdown-menu border-dark rounded-0">
                {pageTypes.map(([name, pageDefinition]) => (
                    <li key={name}>
                        <a className="dropdown-item" role="button" onClick={() => onAddPage?.(pageDefinition)}>
                            Add {name}
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    );
}
