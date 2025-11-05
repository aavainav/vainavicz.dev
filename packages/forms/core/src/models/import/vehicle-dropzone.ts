import { IDropzone, Dropzone } from "./dropzone";
import { IImportableVehicle } from "./importable-vehicle";

export interface IVehicleDropzone extends IDropzone<IImportableVehicle> {
}

/**
 * Represents a specialized dropzone for handling importable vehicle data.
 * This class extends the generic `Dropzone` class and implements the `IVehicleDropzone` interface.
 *
 * @template IImportableVehicle - The type of vehicle data that can be imported.
 */
export class VehicleDropzone extends Dropzone<IImportableVehicle> implements IVehicleDropzone {
    readonly type: IImportableVehicle;

    /**
     * Handles the drop event for the vehicle dropzone.
     *
     * @param event - The drag event containing information about the dropped item.
     */
    public onDrop(event: DragEvent): void {
        // Implementation for handling the drop event for importable vehicles
        event.preventDefault();
        const data = event.dataTransfer?.getData("application/json");
        if (data) {
            const vehicle: IImportableVehicle = JSON.parse(data);
            // Handle the imported vehicle data as needed
        }
    }
}