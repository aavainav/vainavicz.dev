import { IDropzone, Dropzone } from "./dropzone";
import { IImportablePerson } from "./importable-person";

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
     * Handles the drop event for the person dropzone.
     *
     * @param event - The drag event containing information about the dropped item.
     */
    public onDrop(event: DragEvent): void {
        // Implementation for handling the drop event for importable persons
        event.preventDefault();
        const data = event.dataTransfer?.getData("application/json");
        if (data) {
            const person: IImportablePerson = JSON.parse(data);
            // Handle the imported person data as needed
        }
    }
}