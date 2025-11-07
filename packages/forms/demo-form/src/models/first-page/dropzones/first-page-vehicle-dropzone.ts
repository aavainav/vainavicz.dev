import { IVehicleDropzone, VehicleDropzone } from "@forms/core";
import { DemoFormSchema } from "../../demo-form-schema";
import { FirstPageModel } from "../first-page";
import { VehicleSectionModel } from "../vehicle-section";

export interface IFirstPageVehicleDropzone extends IVehicleDropzone {
}

/**
 * Represents a specialized dropzone component for handling vehicle-related data
 * within the context of the demo form.
 * 
 * @extends VehicleDropzone
 * @implements IFirstPageVehicleDropzone
 */
export class FirstPageVehicleDropzone extends VehicleDropzone implements IFirstPageVehicleDropzone {
    static readonly name: string = "first-page-vehicle-dropzone";

    /**
     * Constructs an instance of the FirstPageVehicleDropzone class.
     * 
     * @param page - The PageModel instance representing the current page.
     * @param schema - The DemoFormSchema instance containing the schema definitions.
     */
    constructor(page: FirstPageModel, schema: DemoFormSchema) {
        super(
            page, 
            page.get<VehicleSectionModel>(schema.vehicleSection),
            page.get<VehicleSectionModel>(schema.vehicleSection).getVehicleMake(),
            page.get<VehicleSectionModel>(schema.vehicleSection).getVehicleModel(),
            page.get<VehicleSectionModel>(schema.vehicleSection).getVehicleYear(),
        );
    }
}