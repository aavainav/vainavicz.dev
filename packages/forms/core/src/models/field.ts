import { IEntity } from "./entity";

export enum FieldType {
    Unknown = "unknown",
    String = "string",
    Boolean = "boolean",
    Number = "number",
    Dropdown = "dropdown",
}

export type FieldTypeMap = {
    [FieldType.Unknown]: unknown;
    [FieldType.String]: string;
    [FieldType.Boolean]: boolean;
    [FieldType.Number]: number;
    [FieldType.Dropdown]: string | null;
};

export interface IField<T extends FieldTypeMap[FieldType]> extends IEntity {
    readonly label?: string;
    readonly type: T;
    readonly parentId: string | null;
    value: FieldTypeMap[FieldType] | undefined;
}

export abstract class FieldModel<T extends FieldTypeMap[FieldType]> implements IField<T> {
    readonly id: string;
    readonly parentId: string | null;
    readonly label?: string;
    readonly type: T
    value: FieldTypeMap[FieldType] | undefined = undefined;

    constructor(field: IField<T>) {
        this.id = field.id;
        this.parentId = field.parentId;
        this.type = field.type;
        this.label = field.label;
        this.value = field.value;
    }

    static initialize<T extends FieldType>(label: string | undefined, fieldType: T, parentId: string | null): IField<T> {   
        return {
            id: crypto.randomUUID(),
            label: label,
            parentId: parentId,
            value: fieldType === FieldType.Boolean 
                    ? false as FieldTypeMap[FieldType.Boolean] 
                    : fieldType === FieldType.String 
                        ? "" as FieldTypeMap[FieldType.String] 
                        : fieldType === FieldType.Number 
                            ? 0 as FieldTypeMap[FieldType.Number]
                            : undefined,
            type: fieldType
        }
    }
}