import { IImportablePerson } from "./importable-person";
import { IImportableVehicle } from "./importable-vehicle";
import { DropzoneHelper } from "./dropzone-helper";
import { FieldModel, TValueType } from "../field";
import { PageModel } from "../page";
import { SectionModel } from "../section";
import { withChanges } from "../../utils/clone";

export interface IDropzone<T = IImportablePerson | IImportableVehicle> {
    readonly name: string;
    readonly page: PageModel;
    readonly section: SectionModel;
    readonly fields: Record<string, FieldModel<TValueType> | undefined>;

    readonly type: T;

    getFields(): Record<string, FieldModel<TValueType> | undefined>;
    getIsValid(): boolean;
    getPage(): PageModel;
    getSection(): SectionModel;
    setFields(fields: Record<string, FieldModel<TValueType> | undefined>): this;
    setIsValid(isValid: boolean): this;
    onDrop(data: IImportablePerson | IImportableVehicle): this;
}

/** Represents an abstract base class for a dropzone that handles drag-and-drop for a specific importable item type. */
export abstract class Dropzone<T = IImportablePerson | IImportableVehicle> implements IDropzone<T> {
    public readonly name: string;
    public readonly page: PageModel;
    public readonly section: SectionModel;
    public readonly fields: Record<string, FieldModel<TValueType> | undefined> = {};

    abstract readonly type: T;
    public readonly isValid: boolean = true;

    constructor(page: PageModel, section: SectionModel, fields: Record<string, FieldModel<TValueType> | undefined>) {
        this.page = page;
        this.section = section;

        this.fields = DropzoneHelper.cleanFieldRecord(fields);
    }

    public getFields(): Record<string, FieldModel<TValueType> | undefined> {
        return this.fields;
    }

    public getIsValid(): boolean {
        return this.isValid;
    }

    public getPage(): PageModel {
        return this.page;
    }

    public getSection(): SectionModel {
        return this.section;
    }

    public setFields(fields: Record<string, FieldModel<TValueType> | undefined>): this {
        return withChanges(this, { fields: DropzoneHelper.cleanFieldRecord(fields) });
    }

    public setIsValid(isValid: boolean): this {
        return withChanges(this, { isValid });
    }

    abstract onDrop(data: IImportablePerson | IImportableVehicle): this;

    protected clearFields(): this {
        const fields: Record<string, FieldModel<TValueType> | undefined> = {};

        for (const key in this.fields) {
            fields[key] = this.fields[key]?.setDefaultValue();
        }

        return this.setFields(fields);
    }
}
