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
    readonly type: T
    value: FieldTypeMap[FieldType] | undefined = undefined;

    constructor(field: IField<T>) {
        super(field);

        this.type = field.type;
        this.label = field.label;
        this.value = field.value;
    }

    getParent(): IEntity | null {
        throw new Error("Method not implemented.");
    }

    static initialize<T extends FieldType>(label: string | undefined, fieldType: T, parentId: string | null): FieldModel<T> {
        return new FieldModel<T>({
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
        });
    }
}