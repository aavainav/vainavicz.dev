import { Mutable } from "../utilities/mutable";

export type FieldModelConstructor<T> = new (field: IField) => T;
export type TValueType = string | number | boolean | string[] | number[] | boolean[];

export interface IField {
    readonly id?: string;
    readonly name: string;
    readonly value: TValueType;
    readonly isDirty?: boolean;
}

export interface IFieldModel<T extends TValueType> extends IField {
    id?: string;
    name: string;
    value: T;
    isDirty?: boolean;
}

/**
 * Represents an abstract model for a form field.
 * 
 * @template T - The type of the field's value, which extends `TValueType`.
 * 
 * @implements IFieldModel<T>
 */
export abstract class FieldModel<T extends TValueType> implements IFieldModel<T> {
    public readonly id?: string = crypto.randomUUID();
    public readonly name: string;

    public readonly value: T;
    public isDirty?: boolean = false;

    constructor(field: IField) {
        this.name = field.name;
        this.value = <T>field.value;
    }

    public getIsDirty(): boolean {
        // It is defaulted to false, so we can safely assert non-null here.
        return this.isDirty!;
    }

    public updateValue(value: T): void {
        (this as Mutable<IFieldModel<T>>).value = value;
    }

    public getValue(): T {
        return <T>this.value;
    }
}