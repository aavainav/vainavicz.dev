import { IDefinition, Definition } from "./definition";
import { IField, FieldModel } from "./field";
import { SectionModel } from "./section";
import { SectionDefinition } from "./section-definition";

export type TValueType = string | number | boolean | any;

export interface IFieldDefinition extends IDefinition<IField<TValueType>> {
    readonly isEnabled?: boolean; // Indicates if the field is enabled or disabled
    readonly isDeprecated?: boolean; // Indicates if the field is deprecated
}

export class FieldDefinition<TField extends FieldModel = FieldModel> extends Definition<IField<TValueType>> implements IFieldDefinition {
    public readonly isEnabled: boolean = true ; // Default to true
    public readonly isDeprecated: boolean = false; // Default to false

    constructor(name: string, sectionDefinition: SectionDefinition<SectionModel>) {
        super(
            crypto.randomUUID(),
            name,
            sectionDefinition
        );

        sectionDefinition.registerField(this);
    }
}