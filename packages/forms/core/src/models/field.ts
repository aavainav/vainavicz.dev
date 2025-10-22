import { Mutable } from "../utilities/mutable";

export type TValueType = string | number | boolean | any;

export interface IField {
    readonly id: string;
    readonly name: string;
    readonly value: TValueType;
    readonly isDirty: boolean;
}

export interface IFieldModel extends IField {
    id: string;
    name: string;
    value: TValueType;
    isDirty: boolean;
}

/**
 * Represents a field model that implements the `IFieldModel` interface.
 * This class is used to manage the state and behavior of a form field.
 */
export class FieldModel implements IFieldModel {
    public readonly id: string;
    public readonly name: string;

    public readonly value: TValueType = null;
    public isDirty: boolean = false;

    constructor(field: IField) {
        this.id = field.id;
        this.name = field.name;
    }

    public getIsDirty(): boolean {
        return this.isDirty;
    }

    public updateValue(value: TValueType): void {
        (this as Mutable<IFieldModel>).value = value;
    }

    public getValue(): TValueType {
        return <TValueType>this.value;
    }
}