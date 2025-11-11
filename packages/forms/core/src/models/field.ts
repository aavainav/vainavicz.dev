import { Mutable } from "../utilities/mutable";

export type FieldModelConstructor<T> = new (field: IField) => T;
export type TValueType = string | number | boolean | string[] | number[] | boolean[];

export interface IField {
    readonly id?: string;
    readonly label: string;
    readonly name: string;
    readonly value: TValueType;

    readonly isEnabled?: boolean;
    readonly isDirty?: boolean;
}

export interface IFieldModel<T extends TValueType> extends IField {
    readonly id?: string;
    readonly label: string;
    readonly name: string;
    readonly value: TValueType;

    readonly isEnabled?: boolean;
    readonly isDirty?: boolean;

    getIsDirty(): boolean;
    getIsEmpty(): boolean;
    getIsEnabled(): boolean;
    getValue(): T;
    setDefaultValue(): void;
    setIsEnabled(isEnabled: boolean): void;
    setValue(value: T): void;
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
    public readonly label: string;

    public readonly value: T;

    public isEnabled?: boolean = true;
    public isDirty?: boolean = false;

    /**
     * Creates an instance of a field model.
     * 
     * @param field - The field object containing the properties to initialize the field model.
     * @template T - The type of the field's value.
     */
    constructor(field: IField) {
        this.name = field.name;
        this.label = field.label;
        
        this.value = <T>field.value;
    }

    /**
     * Determines whether the field is marked as dirty.
     * 
     * @returns {boolean} `true` if the field is dirty, otherwise `false`.
     * 
     * @remarks
     * The `isDirty` property is defaulted to `false`, so it is safe to assume
     * that this method will not return `null` or `undefined`.
     */
    public getIsDirty(): boolean {
        return this.isDirty!;
    }

    /**
     * Determines whether the field's value is considered empty.
     * 
     * @returns {boolean} `true` if the field's value is `null`, `undefined`, or an empty string; otherwise, `false`.
     */
    public getIsEmpty(): boolean {
        return this.value === null || this.value === undefined || this.value === "";
    }

    /**
     * Retrieves the enabled state of the field.
     *
     * @returns {boolean} The enabled state of the field.
     */
    public getIsEnabled(): boolean {
        return this.isEnabled!;
    }

    /**
     * Retrieves the current value of the field.
     *
     * @returns The value of the field cast to the generic type `T`.
     */
    public getValue(): T {
        return <T>this.value;
    }

    /**
     * Sets the default value of the field model.
     *
     * @abstract
     */
    abstract setDefaultValue(): void;

    /**
     * Sets the enabled state of the field model.
     *
     * @param isEnabled - The new enabled state to set for the field.
     */
    public setIsEnabled(isEnabled: boolean): void {
        (this as Mutable<IFieldModel<T>>).isEnabled = isEnabled;
    }

    /**
     * Sets the value of the field model.
     *
     * @param value - The new value to set for the field.
     */
    public setValue(value: T): void {
        (this as Mutable<IFieldModel<T>>).value = value;
    }
}