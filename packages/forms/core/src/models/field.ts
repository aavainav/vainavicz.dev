import { EntityModel, IEntity } from "./entity";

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
    value: FieldTypeMap[FieldType] | undefined;
}

export default class FieldModel<T extends FieldTypeMap[FieldType]> extends EntityModel implements IField<T> {
    readonly label?: string;
    readonly type: T; 
    value: FieldTypeMap[FieldType] | undefined = undefined;

    constructor(field: IField<T>) {
        super(field);

        this.type = field.type;
        this.label = field.label;
        this.value = field.value;
    }

    static initialize<T extends FieldTypeMap[FieldType]>(
        this: new (field: IField<T>) => FieldModel<T>,
        name: string,
        title: string,
        type: T
    ): FieldModel<T> {
        return new this({
            id: crypto.randomUUID(),
            name,
            title,
            type,
            label: title,
            value: undefined,
        });
    }
} 