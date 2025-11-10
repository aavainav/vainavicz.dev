import { IPersonDropzone, PersonDropzone } from "@forms/core";
import { S438FormSchema } from "../../s438-form-schema";
import { FrontPageModel } from "../front-page";
import { ViolatorSectionModel } from "../violator-section";

export interface IFrontPageViolatorDropzone extends IPersonDropzone {
}

/**
 * Represents a specialized dropzone component for handling person-related data
 * within the context of the S438 form.
 * 
 * @extends PersonDropzone
 * @implements IFrontPageViolatorDropzone
 */
export class FrontPageViolatorDropzone extends PersonDropzone implements IFrontPageViolatorDropzone {
    readonly name: string = "front-page-violator-dropzone";
    
    /**
     * Constructs an instance of the FrontPageViolatorDropzone class.
     * 
     * @param page - The PageModel instance representing the current page.
     * @param schema - The S438FormSchema instance containing the schema definitions.
     */
    constructor(page: FrontPageModel, schema: S438FormSchema) {
        super(
            page, 
            page.get<ViolatorSectionModel>(schema.violatorSection),
            page.get<ViolatorSectionModel>(schema.violatorSection).getFirstName(),
            page.get<ViolatorSectionModel>(schema.violatorSection).getMiddleName(),
            page.get<ViolatorSectionModel>(schema.violatorSection).getLastName(),
            page.get<ViolatorSectionModel>(schema.violatorSection).getStreetAddress(),
            page.get<ViolatorSectionModel>(schema.violatorSection).getCity(),
            page.get<ViolatorSectionModel>(schema.violatorSection).getState(),
            page.get<ViolatorSectionModel>(schema.violatorSection).getZipCode(),
        );
    }
}