import { IVehicleDropzone, VehicleDropzone } from "@forms/core";
import { PublicContactOrWarningFormSchema } from "../../public-contact-or-warning-form-schema";
import { RecordPageModel } from "../record-page";
import { VehicleSectionModel } from "../vehicle-section";

export interface IRecordPageVehicleDropzone extends IVehicleDropzone {
}

/** Represents the dropzone for importing vehicle data onto the public contact/warning record's vehicle section. */
export class RecordPageVehicleDropzone extends VehicleDropzone implements IRecordPageVehicleDropzone {
    readonly name: string = "record-page-vehicle-dropzone";

    constructor(page: RecordPageModel, schema: PublicContactOrWarningFormSchema) {
        super(
            page,
            page.get<VehicleSectionModel>(schema.vehicleSection),
            page.get<VehicleSectionModel>(schema.vehicleSection).getMake(),
            undefined,
            page.get<VehicleSectionModel>(schema.vehicleSection).getYear()
        );
    }
}
