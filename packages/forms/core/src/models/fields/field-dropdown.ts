import FieldModel, { FieldType, IField } from "../field";

export interface IFieldDropdownOption {
    readonly label: string;
    readonly value: string;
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

    static initializeDropdown(
        label: string | undefined,
        parentId: string | null,
        parentDropdownId: string | undefined = undefined,
        options: Array<IFieldDropdownOption> = []
    ): FieldDropdownModel {
        return new FieldDropdownModel({
            ...FieldModel.initialize(label, FieldType.Dropdown, parentId),
            parentDropdownId: parentDropdownId,
            options: options
        });
    }
}