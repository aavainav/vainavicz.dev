import { Entity, IEntity } from "./entity";

// Utility type to make all properties of a type mutable (non-readonly)
type Mutable<T> = { -readonly[P in keyof T]: T[P] };

export type TValueType = string | number | boolean | object | null;

export interface IField<T = TValueType> {
    readonly id: string;
    readonly sectionId: string;
    readonly name: string;
    readonly value: T;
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
}

export class FieldModel extends Entity<IFieldModelAttributes> implements IFieldModel {
    public readonly id: string;
    public readonly sectionId: string;
    public readonly name: string;
    public readonly description?: string;

    public readonly value: TValueType = null;

    constructor(field: IField) {
        super(field.id || crypto.randomUUID());

        this.id = field.id;
        this.sectionId = field.sectionId;
        this.name = field.name;
    }

    updateValue(value: TValueType): void {
        (this as Mutable<IFieldModel>).value = value;
    }

    getValue(): TValueType {
        return this.value;
    }
}