import { IDropzone, Dropzone } from "./dropzone";
import { DropzoneHelper } from "./dropzone-helper";
import { IImportablePerson } from "./importable-person";
import { StringFieldModel } from "../string-field";
import { PageModel } from "../page";
import { SectionModel } from "../section";

export enum PersonDropzoneFields {
    firstName = "first_name",
    middleName = "middle_name",
    lastName = "last_name",
}

export interface IPersonDropzone extends IDropzone<IImportablePerson> {
}

/**
 * Represents a dropzone specifically designed for handling importable person data.
 * This class extends the generic `Dropzone` class and implements the `IPersonDropzone` interface.
 *
 * @template IImportablePerson - The type of the importable person data.
 */
export class PersonDropzone extends Dropzone<IImportablePerson> implements IPersonDropzone {
    readonly type: IImportablePerson;

    /**
     * Constructs an instance of the PersonDropzone model.
     *
     * @param page - The page model associated with this dropzone.
     * @param section - The section model within the page.
     */
    constructor(
        page: PageModel,
        section: SectionModel,
        firstName: StringFieldModel, 
        middleName: StringFieldModel, 
        lastName: StringFieldModel) {
        super(
            page,
            section,
            {
                [PersonDropzoneFields.firstName]: firstName,
                [PersonDropzoneFields.middleName]: middleName,
                [PersonDropzoneFields.lastName]: lastName
            }
        );
    }

    /**
     * Handles the drop event for the person dropzone.
     *
     * @param event - The drag event containing information about the dropped item.
     */
    public onDrop(data: IImportablePerson): void {
        if (data) {
            const person = data as IImportablePerson;

            DropzoneHelper.setValue(this.fields[PersonDropzoneFields.firstName], person.firstName);
            DropzoneHelper.setValue(this.fields[PersonDropzoneFields.middleName], person.middleName);
            DropzoneHelper.setValue(this.fields[PersonDropzoneFields.lastName], person.lastName);
        }
    }
}