import { IVehicleDropzone, VehicleDropzone } from "@forms/core";
import { S438FormSchema } from "../../s438-form-schema";
import { FrontPageModel } from "../front-page";
import { VehicleSectionModel } from "../vehicle-section";

export interface IFrontPageVehicleDropzone extends IVehicleDropzone {
}

/**
 * Represents a specialized dropzone component for handling vehicle-related data
 * within the context of the S438 form.
 * 
 * @extends VehicleDropzone
 * @implements IFrontPageVehicleDropzone
 */
export class FrontPageVehicleDropzone extends VehicleDropzone implements IFrontPageVehicleDropzone {
    readonly name: string = "front-page-vehicle-dropzone";

    /**
     * Constructs an instance of the FrontPageVehicleDropzone class.
     * 
     * @param page - The PageModel instance representing the current page.
     * @param schema - The S438FormSchema instance containing the schema definitions.
     */
    constructor(page: FrontPageModel, schema: S438FormSchema) {
        super(
            page, 
            page.get<VehicleSectionModel>(schema.vehicleSection),
            page.get<VehicleSectionModel>(schema.vehicleSection).getMake(),
            undefined,
            page.get<VehicleSectionModel>(schema.vehicleSection).getYear()
        );
    }
}