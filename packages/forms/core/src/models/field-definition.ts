import { IDefinition, Definition } from "./definition";
import { IField, FieldModel } from "./field";
import { SectionModel } from "./section";
import { SectionDefinition } from "./section-definition";

export type TValueType = string | number | boolean | any;

export interface IFieldDefinition extends IDefinition<IField<TValueType>> {
    readonly label: string;
    readonly placeholder?: string;
    readonly isEnabled?: boolean; // Indicates if the field is enabled or disabled
    readonly isDeprecated?: boolean; // Indicates if the field is deprecated
}

export class FieldDefinition<TField extends FieldModel> extends Definition<IField<TValueType>> implements IFieldDefinition {
    public readonly label: string;
    public readonly placeholder?: string;
    public readonly isEnabled: boolean;
    public readonly isDeprecated: boolean;

    constructor(sectionDefinition: SectionDefinition<SectionModel>, fieldDefinition: IFieldDefinition) {
        super(
            fieldDefinition.id || crypto.randomUUID(),
            fieldDefinition.name,
            fieldDefinition.valueType,
            fieldDefinition.parent
        );

        this.label = fieldDefinition.label;
        this.placeholder = fieldDefinition.placeholder;
        this.isEnabled = fieldDefinition.isEnabled ?? true;
        this.isDeprecated = fieldDefinition.isDeprecated ?? false;

        sectionDefinition.registerField(this);
    }

    protected createNew(): TField {
        return {} as TField;
    }
}