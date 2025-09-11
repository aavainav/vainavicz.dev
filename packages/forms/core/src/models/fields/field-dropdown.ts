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

export default abstract class FieldDropdownModel extends FieldModel<FieldType.Dropdown> implements IFieldDropdown {
    readonly parentDropdownId: string | undefined;
    readonly options: Array<IFieldDropdownOption> = [];   

    constructor(field: IFieldDropdown) {
        super(field);

        this.parentDropdownId = field.parentDropdownId;
        this.options = field.options;
    }
}