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
    address = "address",
    city = "city",
    state = "state",
    zipCode = "zip_code",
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
        middleName?: StringFieldModel,
        lastName?: StringFieldModel,
        address?: StringFieldModel,
        city?: StringFieldModel,
        state?: StringFieldModel,
        zipCode?: StringFieldModel,
        ) {
        super(
            page,
            section,
            {
                [PersonDropzoneFields.firstName]: firstName,               
                [PersonDropzoneFields.lastName]: lastName,
                [PersonDropzoneFields.middleName]: middleName,
                [PersonDropzoneFields.address]: address,
                [PersonDropzoneFields.city]: city,
                [PersonDropzoneFields.state]: state,
                [PersonDropzoneFields.zipCode]: zipCode,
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
            this.clearFields();

            DropzoneHelper.setValue(this.fields[PersonDropzoneFields.firstName], data.firstName);
            DropzoneHelper.setValue(this.fields[PersonDropzoneFields.middleName], data.middleName);
            DropzoneHelper.setValue(this.fields[PersonDropzoneFields.lastName], data.lastName);
            DropzoneHelper.setValue(this.fields[PersonDropzoneFields.address], data.address);
            DropzoneHelper.setValue(this.fields[PersonDropzoneFields.city], data.city);
            DropzoneHelper.setValue(this.fields[PersonDropzoneFields.state], data.state);
            DropzoneHelper.setValue(this.fields[PersonDropzoneFields.zipCode], data.zipCode);
        }
    }
}