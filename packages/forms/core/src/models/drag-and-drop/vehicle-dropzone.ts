import FieldModel, { FieldTypeMap, FieldType } from "../field";
import Dropzone from "./dropzone";
import { IImportableVehicle } from "./importable-vehicle";

export interface IVehicleDropzone {
    readonly makeField: FieldModel<FieldTypeMap[FieldType.String]>;
    readonly modelField: FieldModel<FieldTypeMap[FieldType.String]>;
    readonly yearField: FieldModel<FieldTypeMap[FieldType.Number]>;

    onDrop(event: DragEvent): void;
}

export default class VehicleDropzone extends Dropzone<IImportableVehicle> implements IVehicleDropzone {
    readonly type: IImportableVehicle;
    readonly makeField: FieldModel<FieldTypeMap[FieldType.String]>;
    readonly modelField: FieldModel<FieldTypeMap[FieldType.String]>;
    readonly yearField: FieldModel<FieldTypeMap[FieldType.Number]>;

    constructor (
        makeField: FieldModel<FieldTypeMap[FieldType.String]>,
        modelField: FieldModel<FieldTypeMap[FieldType.String]>,
        yearField: FieldModel<FieldTypeMap[FieldType.Number]>
    ) {
        super();

        this.makeField = makeField;
        this.modelField = modelField;
        this.yearField = yearField;
    }

    onDrop(event: DragEvent): void {
        const data = event.dataTransfer?.getData("application/json");

        if (data) {
            const vehicleData: IImportableVehicle = JSON.parse(data);
            this.makeField.value = vehicleData.make;
            this.modelField.value = vehicleData.model;
            this.yearField.value = vehicleData.year;
        }
    }
}