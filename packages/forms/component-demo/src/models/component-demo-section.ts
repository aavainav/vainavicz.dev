import { 
    FieldDefinition, 
    SectionModel, 
    ISection,
    StringFieldModel 
} from "@forms/core";

export interface IComponentDemoSection extends ISection {
    readonly inputField1: FieldDefinition<StringFieldModel>;
    readonly inputField2: FieldDefinition<StringFieldModel>;
    readonly inputField3: FieldDefinition<StringFieldModel>;
    readonly inputField4: FieldDefinition<StringFieldModel>;
    readonly inputField5: FieldDefinition<StringFieldModel>;
    readonly inputField6: FieldDefinition<StringFieldModel>;
    readonly inputField7: FieldDefinition<StringFieldModel>;
    readonly inputField8: FieldDefinition<StringFieldModel>;
    readonly inputField9: FieldDefinition<StringFieldModel>;
    readonly inputField10: FieldDefinition<StringFieldModel>;
}

/**
 * Represents a section model for a component demo, extending the base `SectionModel`.
 * This class provides definitions for multiple input fields and methods to retrieve their values.
 *
 * @template StringFieldModel - The type of the string field model used in the field definitions.
 * @extends SectionModel
 * @implements IComponentDemoSection
 */
export class ComponentDemoSection extends SectionModel implements IComponentDemoSection {
    readonly inputField1: FieldDefinition<StringFieldModel>;
    readonly inputField2: FieldDefinition<StringFieldModel>;
    readonly inputField3: FieldDefinition<StringFieldModel>;
    readonly inputField4: FieldDefinition<StringFieldModel>;
    readonly inputField5: FieldDefinition<StringFieldModel>;
    readonly inputField6: FieldDefinition<StringFieldModel>;
    readonly inputField7: FieldDefinition<StringFieldModel>;
    readonly inputField8: FieldDefinition<StringFieldModel>;
    readonly inputField9: FieldDefinition<StringFieldModel>;
    readonly inputField10: FieldDefinition<StringFieldModel>;

    /**
     * Retrieves the value of the input field `inputField1` as a `StringFieldModel`.
     *
     * @returns The `StringFieldModel` instance associated with `inputField1`.
     */
    public getInputField1() {
        return this.get<StringFieldModel>(this.inputField1);
    }

    /**
     * Retrieves the value of the `inputField2` as a `StringFieldModel`.
     *
     * @returns The `StringFieldModel` instance associated with `inputField2`.
     */
    public getInputField2() {
        return this.get<StringFieldModel>(this.inputField2);
    }
}