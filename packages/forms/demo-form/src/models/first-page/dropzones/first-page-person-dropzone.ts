import { IPersonDropzone, PersonDropzone } from "@forms/core";
import { DemoFormSchema } from "../../demo-form-schema";
import { FirstPageModel } from "../first-page";
import { PersonSectionModel } from "../person-section";

export interface IFirstPagePersonDropzone extends IPersonDropzone {
}

/**
 * Represents a specialized dropzone component for handling person-related data
 * within the context of the demo form.
 * 
 * @extends PersonDropzone
 * @implements IFirstPagePersonDropzone
 */
export class FirstPagePersonDropzone extends PersonDropzone implements IFirstPagePersonDropzone {
    readonly name: string = "first-page-person-dropzone";

    /**
     * Constructs an instance of the FirstPagePersonDropzone class.
     * 
     * @param page - The PageModel instance representing the current page.
     * @param schema - The DemoFormSchema instance containing the schema definitions.
     */
    constructor(page: FirstPageModel, schema: DemoFormSchema) {
        super(
            page, 
            page.get<PersonSectionModel>(schema.personSection),
            page.get<PersonSectionModel>(schema.personSection).getFirstName(),
            undefined,
            page.get<PersonSectionModel>(schema.personSection).getLastName(),
            page.get<PersonSectionModel>(schema.personSection).getAddress(),
            page.get<PersonSectionModel>(schema.personSection).getCity(),
            page.get<PersonSectionModel>(schema.personSection).getState(),
            page.get<PersonSectionModel>(schema.personSection).getZipCode()
        );
    }
}