import { EntityModel, IEntity } from "./entity";
import RuleModel from "./validation/rule";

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
    readonly rules: Array<RuleModel>;
    value: FieldTypeMap[FieldType] | undefined;
}

export default class FieldModel<T extends FieldTypeMap[FieldType]> extends EntityModel implements IField<T> {
    readonly label?: string;
    readonly type: T;
    readonly rules: Array<RuleModel>;
    value: FieldTypeMap[FieldType] | undefined = undefined;

    constructor(field: IField<T>) {
        super(field);

        this.label = field.label;
        this.type = field.type;
        this.rules = field.rules;
        this.value = field.value;
    }

    get isEmpty(): boolean {
        return this.value === null || this.value === undefined || this.value === "" || this.value === false;
    }

    static initialize<T extends FieldTypeMap[FieldType]>(
        this: new (field: IField<T>) => FieldModel<T>,
        name: string,
        title: string,
        type: T,
        rules: Array<RuleModel> = [],
    ): FieldModel<T> {
        return new this({
            id: crypto.randomUUID(),
            label: title,
            name,
            title,
            type,
            rules: rules,
            value: undefined,
        });
    }
} 