import { FieldModel, TValueType } from "../models/field";
import { FieldDefinition } from "../models/field-definition";
import { FormModel } from "../models/form";
import { SectionModel } from "../models/section";

/** A form's data contract while it is being built up, before it is handed out as readonly. */
export type FormValues<TData> = { -readonly [TKey in keyof TData]: TData[TKey] };

/** Translates between a form and the data contract it publishes. */
export interface IFormMapper<TForm extends FormModel, TData extends object> {
    /** Returns the form's current values as its data contract, emitting only the fields the form owns. */
    extract(form: TForm): TData;
    /** Returns a new form with the given data applied; fields the data does not mention keep the values they hold. */
    populate(form: TForm, data: TData): TForm;
}

/**
 * Represents an abstract base class for a form's data mapper.
 *
 * A mapper is hand-written per form: every field it carries is listed by name, in a method per section, so a
 * field added to the form and forgotten here shows up as a gap a reader can see. What the base contributes is
 * the pair of field-level primitives every mapper needs and the shape of the two directions.
 */
export abstract class FormMapper<TForm extends FormModel, TData extends object> implements IFormMapper<TForm, TData> {
    abstract extract(form: TForm): TData;
    abstract populate(form: TForm, data: TData): TForm;

    /**
     * Assigns the field's value to the given key, leaving the key absent when the field is empty so that an
     * unanswered field reads as missing rather than as its type's default - an untouched number field holds 0,
     * which would otherwise be reported as a vehicle year of 0. A boolean field is never empty, so every checkbox
     * reports its true/false state.
     */
    protected read<TKey extends keyof TData>(data: FormValues<TData>, key: TKey, field: FieldModel<TValueType>): void {
        if (!field.getIsEmpty()) {
            data[key] = <TData[TKey]>(<unknown>field.getValue());
        }
    }

    /** Returns a new section with the field set from the given value, or the section unchanged when the value is undefined. */
    protected write<TSection extends SectionModel>(section: TSection, definition: FieldDefinition<FieldModel<TValueType>>, value: TValueType | undefined): TSection {
        return value === undefined
            ? section
            : section.set(definition, section.get<FieldModel<TValueType>>(definition).setValue(value));
    }
}
