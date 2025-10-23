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

    public getInputField1() {
        return this.get<StringFieldModel>(this.inputField1);
    }

    public getInputField2() {
        return this.get<StringFieldModel>(this.inputField2);
    }
}