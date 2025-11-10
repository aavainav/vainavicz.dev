import { IDropzone, Dropzone } from "./dropzone";
import { DropzoneHelper } from "./dropzone-helper";
import { IImportableVehicle } from "./importable-vehicle";
import { StringFieldModel } from "../string-field";
import { PageModel } from "../page";
import { SectionModel } from "../section";
import { NumberFieldModel } from "../number-field";

export enum VehicleDropzoneFields {
    make = "make",
    model = "model",
    year = "year",
}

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
     * Constructs an instance of the VehicleDropzone model.
     *
     * @param page - The page model associated with this dropzone.
     * @param section - The section model within the page.
     */
    constructor(
        page: PageModel,
        section: SectionModel,
        make: StringFieldModel, 
        model?: StringFieldModel, 
        year?: NumberFieldModel) {
        super(
            page,
            section,
            {
                [VehicleDropzoneFields.make]: make,
                [VehicleDropzoneFields.model]: model,
                [VehicleDropzoneFields.year]: year
            }
        );
    }

    /**
     * Handles the drop event for the vehicle dropzone.
     *
     * @param data - The data of the dropped item.
     */
    public onDrop(data: IImportableVehicle): void {
        if (data) {
            this.clearFields();

            DropzoneHelper.setValue(this.fields[VehicleDropzoneFields.make], data.make);
            DropzoneHelper.setValue(this.fields[VehicleDropzoneFields.model], data.model);
            DropzoneHelper.setValue(this.fields[VehicleDropzoneFields.year], data.year);
        }
    }
}