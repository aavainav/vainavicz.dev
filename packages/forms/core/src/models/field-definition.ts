import { IDefinition, Definition } from "./definition";
import { FieldModel } from "./field";
import { SectionModel } from "./section";
import { SectionDefinition } from "./section-definition";

export type TValueType = string | number | boolean | any;

export interface IFieldDefinition extends IDefinition {
    readonly isEnabled?: boolean; // Indicates if the field is enabled or disabled
    readonly isDeprecated?: boolean; // Indicates if the field is deprecated
}

export class FieldDefinition<TField extends FieldModel = FieldModel> extends Definition implements IFieldDefinition {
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

    public createNew(): FieldModel {
        return new FieldModel({ id: crypto.randomUUID(), sectionId: "", name: "", value: null, isDirty: false }) as TField;
    }
}