import { IDropzone, Dropzone } from "./dropzone";
import { DropzoneHelper } from "./dropzone-helper";
import { IImportablePerson } from "./importable-person";
import { StringFieldModel } from "../string-field";
import { PageModel } from "../page";
import { SectionModel } from "../section";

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

    private readonly firstName: StringFieldModel;
    private readonly middleName: StringFieldModel;
    private readonly lastName: StringFieldModel;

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
            [firstName, middleName, lastName]
        );

        this.firstName = firstName;
        this.middleName = middleName;
        this.lastName = lastName;
    }

    /**
     * Handles the drop event for the person dropzone.
     *
     * @param event - The drag event containing information about the dropped item.
     */
    public onDrop(event: DragEvent): void {
        event.preventDefault();

        // TODO: Implement validation to ensure the dropped data is of type IImportablePerson.
        const data = event.dataTransfer?.getData("application/json");
        if (data) {
            const person: IImportablePerson = JSON.parse(data);
            
            console.log("Person dropped:", person);

            DropzoneHelper.setValue(this.firstName, person.firstName);
            DropzoneHelper.setValue(this.middleName, person.middleName);
            DropzoneHelper.setValue(this.lastName, person.lastName);
        }
    }
}