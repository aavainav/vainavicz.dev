import FieldModel, { FieldTypeMap, FieldType } from "../field";
import Dropzone from "./dropzone";
import { IImportablePerson } from "./importable-person";

export interface IPersonDropzone {
    readonly firstNameField: FieldModel<FieldTypeMap[FieldType.String]>;
    readonly lastNameField: FieldModel<FieldTypeMap[FieldType.String]>;

    onDrop(event: DragEvent): void;
}

export default class PersonDropzone extends Dropzone<IImportablePerson> implements IPersonDropzone {
    readonly type: IImportablePerson;
    readonly firstNameField: FieldModel<FieldTypeMap[FieldType.String]>;
    readonly lastNameField: FieldModel<FieldTypeMap[FieldType.String]>;

    constructor (
        firstNameField: FieldModel<FieldTypeMap[FieldType.String]>,
        lastNameField: FieldModel<FieldTypeMap[FieldType.String]>
    ) {
        super();

        this.firstNameField = firstNameField;
        this.lastNameField = lastNameField;
    }

    onDrop(event: DragEvent): void {
        const data = event.dataTransfer?.getData("application/json");

        if (data) {
            const personData: IImportablePerson = JSON.parse(data);
            this.firstNameField.value = personData.firstName;
            this.lastNameField.value = personData.lastName;
        }
    }
}