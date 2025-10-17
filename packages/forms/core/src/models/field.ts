import { Entity, IEntity } from "./entity";

// Utility type to make all properties of a type mutable (non-readonly)
type Mutable<T> = { -readonly[P in keyof T]: T[P] };

export type TValueType = string | number | boolean | any;

export interface IField {
    readonly id: string;
    readonly sectionId: string;
    readonly name: string;
    readonly value: TValueType;
    readonly isDirty: boolean;
}

export interface IFieldModel extends IEntity {
    id: string;
    sectionId: string;
    name: string;
    value: TValueType;
    isDirty: boolean;
}

export class FieldModel extends Entity implements IFieldModel {
    public readonly id: string;
    public readonly sectionId: string;
    public readonly name: string;

    public readonly value: TValueType = null;
    public isDirty: boolean = false;

    constructor(field: IField) {
        super(field.id || crypto.randomUUID());

        this.id = field.id;
        this.sectionId = field.sectionId;
        this.name = field.name;
    }

    public getIsDirty(): boolean {
        return this.isDirty;
    }

    public updateValue(value: TValueType): void {
        (this as Mutable<IFieldModel>).value = value;
    }

    public getValue(): TValueType {
        return this.value;
    }
}