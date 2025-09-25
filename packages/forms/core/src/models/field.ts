import { EntityModel, IEntity } from "./entity";
import { IDropdownItem } from "./dropdown/dropdown-item";
import RuleModel from "./validation/rule";

export enum FontSize {
    Small = "small",
    Medium = "medium",
    Large = "large"
}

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
    readonly type: T;

    readonly childDropdownId?: string;
    readonly dropdownItems?: Array<IDropdownItem>;
    readonly rules?: Array<RuleModel>;

    value?: FieldTypeMap[FieldType] | undefined;
    isDirty?: boolean;
    hasFocus?: boolean;
}

export default class FieldModel<T extends FieldTypeMap[FieldType]> extends EntityModel implements IField<T> {
    readonly type: T;
    readonly childDropdownId?: string;
    readonly dropdownItems: Array<IDropdownItem>;
    readonly rules: Array<RuleModel>;

    public value: FieldTypeMap[FieldType] | undefined = undefined;
    public isDirty: boolean = false;
    public hasFocus: boolean = false;
 
    constructor(field: IField<T>) {
        super(field);

        this.type = field.type;
        this.childDropdownId = field.childDropdownId;
        this.dropdownItems = field.dropdownItems ?? [];
        this.rules = field.rules ?? [];
        this.value = field.value ?? undefined;
    }

    get isEmpty(): boolean {
        return this.value === null || this.value === undefined || this.value === "" || this.value === false;
    }

    static initialize<T extends FieldTypeMap[FieldType]>(field: IField<T>): FieldModel<T> {
        return new FieldModel<T>(field);
    }
}