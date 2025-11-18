import { 
    ISection,
    BooleanFieldModel,
    FieldDefinition, 
    FormModel,
    NumberFieldModel,
    SectionModel, 
    StringFieldModel
} from "@forms/core";
import { ComponentDemoSchema } from "./component-demo-schema";

export interface IComponentDemoSection extends ISection {
    readonly inputField1: FieldDefinition<StringFieldModel>;
    readonly inputField2: FieldDefinition<BooleanFieldModel>;
    readonly inputField3: FieldDefinition<BooleanFieldModel>;
    readonly inputField4: FieldDefinition<BooleanFieldModel>;
    readonly inputField5: FieldDefinition<BooleanFieldModel>;
    readonly inputField6: FieldDefinition<BooleanFieldModel>;
    readonly inputField7: FieldDefinition<BooleanFieldModel>;
    readonly inputField8: FieldDefinition<BooleanFieldModel>;
    readonly inputField9: FieldDefinition<BooleanFieldModel>;
    readonly inputField10: FieldDefinition<StringFieldModel>;
    readonly inputField11: FieldDefinition<StringFieldModel>;
    readonly inputField12: FieldDefinition<StringFieldModel>;
    readonly inputField13: FieldDefinition<NumberFieldModel>;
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
    private schema: ComponentDemoSchema = FormModel.getSchema<ComponentDemoSchema>(ComponentDemoSchema.symbol);

    readonly inputField1: FieldDefinition<StringFieldModel> = this.schema.inputField1;
    readonly inputField2: FieldDefinition<BooleanFieldModel> = this.schema.inputField2;
    readonly inputField3: FieldDefinition<BooleanFieldModel> = this.schema.inputField3;
    readonly inputField4: FieldDefinition<BooleanFieldModel> = this.schema.inputField4;
    readonly inputField5: FieldDefinition<BooleanFieldModel> = this.schema.inputField5;
    readonly inputField6: FieldDefinition<BooleanFieldModel> = this.schema.inputField6;
    readonly inputField7: FieldDefinition<BooleanFieldModel> = this.schema.inputField7;
    readonly inputField8: FieldDefinition<BooleanFieldModel> = this.schema.inputField8;
    readonly inputField9: FieldDefinition<BooleanFieldModel> = this.schema.inputField9;
    readonly inputField10: FieldDefinition<StringFieldModel> = this.schema.inputField10;
    readonly inputField11: FieldDefinition<StringFieldModel> = this.schema.inputField11;
    readonly inputField12: FieldDefinition<StringFieldModel> = this.schema.inputField12;
    readonly inputField13: FieldDefinition<NumberFieldModel> = this.schema.inputField13;

    /**
     * Retrieves the value of the input field `inputField1` as a `StringFieldModel`.
     *
     * @returns The `StringFieldModel` instance associated with `inputField1`.
     */
    public getInputField1() {
        return this.get<StringFieldModel>(this.inputField1);
    }

    /**
     * Retrieves the value of the `inputField2` as a `BooleanFieldModel`.
     *
     * @returns The `BooleanFieldModel` instance associated with `inputField2`.
     */
    public getInputField2() {
        return this.get<BooleanFieldModel>(this.inputField2);
    }

    /**
     * Retrieves the value of the `inputField3` as a `BooleanFieldModel`.
     *
     * @returns The `BooleanFieldModel` instance associated with `inputField3`.
     */
    public getInputField3() {
        return this.get<BooleanFieldModel>(this.inputField3);
    }

    /**
     * Retrieves the value of the `inputField4` as a `BooleanFieldModel`.
     *
     * @returns The `BooleanFieldModel` instance associated with `inputField4`.
     */
    public getInputField4() {
        return this.get<BooleanFieldModel>(this.inputField4);
    }

    /**
     * Retrieves the value of the `inputField5` as a `BooleanFieldModel`.
     *
     * @returns The `BooleanFieldModel` instance associated with `inputField5`.
     */
    public getInputField5() {
        return this.get<BooleanFieldModel>(this.inputField5);
    }

    /**
     * Retrieves the value of the `inputField6` as a `BooleanFieldModel`.
     *
     * @returns The `BooleanFieldModel` instance associated with `inputField6`.
     */
    public getInputField6() {
        return this.get<BooleanFieldModel>(this.inputField6);
    }

    /**
     * Retrieves the value of the `inputField7` as a `BooleanFieldModel`.
     *
     * @returns The `BooleanFieldModel` instance associated with `inputField7`.
     */
    public getInputField7() {
        return this.get<BooleanFieldModel>(this.inputField7);
    }

    /**
     * Retrieves the value of the `inputField8` as a `BooleanFieldModel`.
     *
     * @returns The `BooleanFieldModel` instance associated with `inputField8`.
     */
    public getInputField8() {
        return this.get<BooleanFieldModel>(this.inputField8);
    }

    /**
     * Retrieves the value of the `inputField9` as a `BooleanFieldModel`.
     *
     * @returns The `BooleanFieldModel` instance associated with `inputField9`.
     */
    public getInputField9() {
        return this.get<BooleanFieldModel>(this.inputField9);
    }

    /**
     * Retrieves the value of the `inputField10` as a `StringFieldModel`.
     *
     * @returns The `StringFieldModel` instance associated with `inputField10`.
     */
    public getInputField10() {
        return this.get<StringFieldModel>(this.inputField10);
    }

    /**
     * Retrieves the value of the `inputField11` as a `StringFieldModel`.
     *
     * @returns The `StringFieldModel` instance associated with `inputField11`.
     */
    public getInputField11() {
        return this.get<StringFieldModel>(this.inputField11);
    }

    /**
     * Retrieves the value of the `inputField12` as a `StringFieldModel`.
     *
     * @returns The `StringFieldModel` instance associated with `inputField12`.
     */
    public getInputField12() {
        return this.get<StringFieldModel>(this.inputField12);
    }

    /**
     * Retrieves the value of the `inputField13` as a `NumberFieldModel`.
     *
     * @returns The `NumberFieldModel` instance associated with `inputField13`.
     */
    public getInputField13() {
        return this.get<NumberFieldModel>(this.inputField13);
    }
}