import { IDefinition, Definition } from "./definition";
import { FieldModel } from "./field";

export type TValueType = string | number | boolean | any;

export interface IFieldDefinition extends IDefinition {
    readonly label: string;
    readonly placeholder?: string;
}

export class FieldDefinition<TField extends FieldModel> extends Definition implements IFieldDefinition {
    public readonly label: string;
    public readonly placeholder?: string;

    constructor(fieldDefinition: IFieldDefinition) {
        super(
            fieldDefinition.id || crypto.randomUUID(),
            fieldDefinition.name,
            fieldDefinition.valueType
        );

        this.label = fieldDefinition.label;
        this.placeholder = fieldDefinition.placeholder;
    }

    protected createField(): TField {
        return {} as TField;
    }
}