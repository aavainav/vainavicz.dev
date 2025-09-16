import { EntityModel, IEntity } from "./entity";
import { IDropdownItem } from "./dropdown/dropdown-item";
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
    [FieldType.Dropdown]: string;
};

export interface IField<T extends FieldTypeMap[FieldType]> extends IEntity {
    readonly childDropdownId?: string;
    readonly label?: string;
    readonly type: T;
    readonly dropdownItems: Array<IDropdownItem>;
    readonly rules: Array<RuleModel>;
    value: FieldTypeMap[FieldType] | undefined;
    isDirty?: boolean;
}

export default class FieldModel<T extends FieldTypeMap[FieldType]> extends EntityModel implements IField<T> {
    readonly childDropdownId?: string;
    readonly label?: string;
    readonly type: T;
    readonly dropdownItems: Array<IDropdownItem>;
    readonly rules: Array<RuleModel>;

    public value: FieldTypeMap[FieldType] | undefined = undefined;
    public isDirty: boolean = false;

    constructor(field: IField<T>) {
        super(field);

        this.childDropdownId = field.childDropdownId;
        this.label = field.label;
        this.type = field.type;
        this.dropdownItems = field.dropdownItems;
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
        childDropdownId: string | undefined = undefined,
        dropdownItems: Array<IDropdownItem> = [],
    ): FieldModel<T> {
        return new this({
            id: crypto.randomUUID(),
            childDropdownId,
            label: title,
            name,
            title,
            type,
            dropdownItems: dropdownItems,
            rules: rules,
            value: undefined,
        });
    }
} 