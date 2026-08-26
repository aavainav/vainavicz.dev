import { IPersonDropzone, PersonDropzone } from "@forms/core";
import { S438FormSchema } from "../../s438-form-schema";
import { FrontPageModel } from "../front-page";
import { OwnerSectionModel } from "../owner-section";

export interface IFrontPageOwnerDropzone extends IPersonDropzone {
}

/**
 * Represents a specialized dropzone component for handling person-related data
 * within the context of the S438 form.
 * 
 * @extends PersonDropzone
 * @implements IFrontPageOwnerDropzone
 */
export class FrontPageOwnerDropzone extends PersonDropzone implements IFrontPageOwnerDropzone {
    readonly name: string = "front-page-owner-dropzone";
    
    /**
     * Constructs an instance of the FrontPageOwnerDropzone class.
     * 
     * @param page - The PageModel instance representing the current page.
     * @param schema - The S438FormSchema instance containing the schema definitions.
     */
    constructor(page: FrontPageModel, schema: S438FormSchema) {
        super(
            page, 
            page.get<OwnerSectionModel>(schema.ownerSection),
            page.get<OwnerSectionModel>(schema.ownerSection).getFirstName(),
            page.get<OwnerSectionModel>(schema.ownerSection).getMiddleName(),
            page.get<OwnerSectionModel>(schema.ownerSection).getLastName(),
            page.get<OwnerSectionModel>(schema.ownerSection).getStreetAddress(),
            page.get<OwnerSectionModel>(schema.ownerSection).getCity(),
            page.get<OwnerSectionModel>(schema.ownerSection).getState(),
            page.get<OwnerSectionModel>(schema.ownerSection).getZipCode(),
        );
    }
}