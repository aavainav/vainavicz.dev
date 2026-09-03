import { DraggableItemType } from "./draggable-item";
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

/** Defines a dropzone for handling importable vehicle data. */
export interface IVehicleDropzone extends IDropzone<IImportableVehicle> {
}

/** Represents a dropzone for handling importable vehicle data. */
export class VehicleDropzone extends Dropzone<IImportableVehicle> implements IVehicleDropzone {
    readonly type: DraggableItemType = "vehicle";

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

    public onDrop(data: IImportableVehicle): this {
        if (!data) {
            return this;
        }

        let dropzone = this.clearFields();

        dropzone = DropzoneHelper.setValue(dropzone, VehicleDropzoneFields.make, data.make);
        dropzone = DropzoneHelper.setValue(dropzone, VehicleDropzoneFields.model, data.model);
        dropzone = DropzoneHelper.setValue(dropzone, VehicleDropzoneFields.year, data.year);

        return dropzone;
    }
}
