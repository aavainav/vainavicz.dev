import FieldModel, { FieldType, IField } from "../field";
import RuleModel from "../validation/rule";

export interface IFieldDropdownOption {
    readonly code: string;
    readonly description: string;
}

export interface IFieldDropdown extends IField<FieldType.Dropdown> {
    // TODO: Support parent dropdowns
    readonly parentDropdownId: string | undefined;
    readonly options: Array<IFieldDropdownOption>;
}

export default class FieldDropdownModel extends FieldModel<FieldType.Dropdown> implements IFieldDropdown {
    readonly parentDropdownId: string | undefined;
    readonly options: Array<IFieldDropdownOption> = [];   

    constructor(field: IFieldDropdown) {
        super(field);

        this.parentDropdownId = field.parentDropdownId;
        this.options = field.options;
    }

    static init(name: string, label: string, parentDropdownId?: string, options: Array<IFieldDropdownOption> = [], rules: Array<RuleModel> = []): FieldDropdownModel {
        return new FieldDropdownModel({
            id: crypto.randomUUID(),
            name,
            title: label,
            label,
            parentDropdownId,
            options,
            type: FieldType.Dropdown,
            rules,
            value: undefined,
        });
    }
}