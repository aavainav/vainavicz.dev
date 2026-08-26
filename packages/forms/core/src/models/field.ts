import { withChanges } from "../utils/clone";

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
    setDefaultValue(): this;
    setIsDirty(isDirty: boolean): this;
    setIsEnabled(isEnabled: boolean): this;
    setValue(value: T): this;
}

/** Represents an abstract model for a form field. */
export abstract class FieldModel<T extends TValueType> implements IFieldModel<T> {
    public readonly id?: string = crypto.randomUUID();
    public readonly name: string;
    public readonly label: string;

    public readonly value: T;

    public readonly isEnabled?: boolean = true;
    public readonly isDirty?: boolean = false;

    constructor(field: IField) {
        this.name = field.name;
        this.label = field.label;

        this.value = <T>field.value;
    }

    public getIsDirty(): boolean {
        return this.isDirty!;
    }

    public getIsEmpty(): boolean {
        return this.value === null || this.value === undefined || this.value === "";
    }

    public getIsEnabled(): boolean {
        return this.isEnabled!;
    }

    public getValue(): T {
        return <T>this.value;
    }

    abstract setDefaultValue(): this;

    public setIsDirty(isDirty: boolean): this {
        return withChanges(this, { isDirty });
    }

    public setIsEnabled(isEnabled: boolean): this {
        return withChanges(this, { isEnabled });
    }

    public setValue(value: T): this {
        return withChanges(this, { value });
    }
}
