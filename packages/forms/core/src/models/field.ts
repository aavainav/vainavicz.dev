import { Entity, IEntity } from "./entity";

// Utility type to make all properties of a type mutable (non-readonly)
type Mutable<T> = { -readonly[P in keyof T]: T[P] };

export type TValueType = string | number | boolean | any;

export interface IField<T = TValueType> {
    readonly id: string;
    readonly sectionId: string;
    readonly name: string;
    readonly value: T;
    readonly isDirty: boolean;
}

export interface IFieldAttributes extends Omit<IField, "id" | "revision"> {
}

export interface IFieldModelAttributes extends IField {
}

export interface IFieldModel extends IEntity<IFieldModelAttributes> {
    id: string;
    sectionId: string;
    name: string;
    value: TValueType;
    isDirty: boolean;
}

export class FieldModel extends Entity<IFieldModelAttributes> implements IFieldModel {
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

    public static create (): FieldModel {
        return new FieldModel({
            id: crypto.randomUUID(),
            sectionId: "",
            name: "",
            value: null,
            isDirty: false
        });
    }
}