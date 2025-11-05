import { IDropzone, Dropzone } from "./dropzone";
import { DropzoneHelper } from "./dropzone-helper";
import { IImportableVehicle } from "./importable-vehicle";
import { StringFieldModel } from "../string-field";
import { PageModel } from "../page";
import { SectionModel } from "../section";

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

    private readonly make: StringFieldModel;
    private readonly model: StringFieldModel;
    private readonly year: StringFieldModel;

    /**
     * Constructs an instance of the VehicleDropzone model.
     *
     * @param page - The page model associated with this dropzone.
     * @param section - The section model within the page.
     */
    constructor(
        page: PageModel,
        section: SectionModel,
        make: StringFieldModel, 
        model: StringFieldModel, 
        year: StringFieldModel) {
        super(
            page,
            section,
            [make, model, year]
        );

        this.make = make;
        this.model = model;
        this.year = year;
    }

    /**
     * Handles the drop event for the vehicle dropzone.
     *
     * @param event - The drag event containing information about the dropped item.
     */
    public onDrop(event: DragEvent): void {
        event.preventDefault();

        // TODO: Implement validation to ensure the dropped data is of type IImportableVehicle.
        const data = event.dataTransfer?.getData("application/json");
        if (data) {
            const vehicle: IImportableVehicle = JSON.parse(data);

            DropzoneHelper.setValue(this.make, vehicle.make);
            DropzoneHelper.setValue(this.model, vehicle.model);
            DropzoneHelper.setValue(this.year, vehicle.year);
        }
    }
}