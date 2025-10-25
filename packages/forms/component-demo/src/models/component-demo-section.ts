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
    private readonly componentDemoSectionDefinition: IComponentDemoSection = this.getDefinition<IComponentDemoSection>();

    readonly inputField1: FieldDefinition<StringFieldModel> = this.componentDemoSectionDefinition.inputField1;
    readonly inputField2: FieldDefinition<StringFieldModel> = this.componentDemoSectionDefinition.inputField2;
    readonly inputField3: FieldDefinition<StringFieldModel> = this.componentDemoSectionDefinition.inputField3;
    readonly inputField4: FieldDefinition<StringFieldModel> = this.componentDemoSectionDefinition.inputField4;
    readonly inputField5: FieldDefinition<StringFieldModel> = this.componentDemoSectionDefinition.inputField5;
    readonly inputField6: FieldDefinition<StringFieldModel> = this.componentDemoSectionDefinition.inputField6;
    readonly inputField7: FieldDefinition<StringFieldModel> = this.componentDemoSectionDefinition.inputField7;
    readonly inputField8: FieldDefinition<StringFieldModel> = this.componentDemoSectionDefinition.inputField8;
    readonly inputField9: FieldDefinition<StringFieldModel> = this.componentDemoSectionDefinition.inputField9;
    readonly inputField10: FieldDefinition<StringFieldModel> = this.componentDemoSectionDefinition.inputField10;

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

    /**
     * Retrieves the value of the `inputField3` as a `StringFieldModel`.
     *
     * @returns The `StringFieldModel` instance associated with `inputField3`.
     */
    public getInputField3() {
        return this.get<StringFieldModel>(this.inputField3);
    }

    /**
     * Retrieves the value of the `inputField4` as a `StringFieldModel`.
     *
     * @returns The `StringFieldModel` instance associated with `inputField4`.
     */
    public getInputField4() {
        return this.get<StringFieldModel>(this.inputField4);
    }

    /**
     * Retrieves the value of the `inputField5` as a `StringFieldModel`.
     *
     * @returns The `StringFieldModel` instance associated with `inputField5`.
     */
    public getInputField5() {
        return this.get<StringFieldModel>(this.inputField5);
    }

    /**
     * Retrieves the value of the `inputField6` as a `StringFieldModel`.
     *
     * @returns The `StringFieldModel` instance associated with `inputField6`.
     */
    public getInputField6() {
        return this.get<StringFieldModel>(this.inputField6);
    }

    /**
     * Retrieves the value of the `inputField7` as a `StringFieldModel`.
     *
     * @returns The `StringFieldModel` instance associated with `inputField7`.
     */
    public getInputField7() {
        return this.get<StringFieldModel>(this.inputField7);
    }

    /**
     * Retrieves the value of the `inputField8` as a `StringFieldModel`.
     *
     * @returns The `StringFieldModel` instance associated with `inputField8`.
     */
    public getInputField8() {
        return this.get<StringFieldModel>(this.inputField8);
    }

    /**
     * Retrieves the value of the `inputField9` as a `StringFieldModel`.
     *
     * @returns The `StringFieldModel` instance associated with `inputField9`.
     */
    public getInputField9() {
        return this.get<StringFieldModel>(this.inputField9);
    }

    /**
     * Retrieves the value of the `inputField10` as a `StringFieldModel`.
     *
     * @returns The `StringFieldModel` instance associated with `inputField10`.
     */
    public getInputField10() {
        return this.get<StringFieldModel>(this.inputField10);
    }
}