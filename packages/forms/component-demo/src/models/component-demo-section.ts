import { SectionModel, ISection, FieldDefinition, FieldModel } from "@forms/core";

export interface IComponentDemoSection extends ISection {
    readonly inputField1: FieldDefinition<FieldModel>;
    readonly inputField2: FieldDefinition<FieldModel>;
    readonly inputField3: FieldDefinition<FieldModel>;
    readonly inputField4: FieldDefinition<FieldModel>;
    readonly inputField5: FieldDefinition<FieldModel>;
    readonly inputField6: FieldDefinition<FieldModel>;
    readonly inputField7: FieldDefinition<FieldModel>;
    readonly inputField8: FieldDefinition<FieldModel>;
    readonly inputField9: FieldDefinition<FieldModel>;
    readonly inputField10: FieldDefinition<FieldModel>;
}

export class ComponentDemoSection extends SectionModel implements IComponentDemoSection {
    readonly inputField1: FieldDefinition<FieldModel>;
    readonly inputField2: FieldDefinition<FieldModel>;
    readonly inputField3: FieldDefinition<FieldModel>;
    readonly inputField4: FieldDefinition<FieldModel>;
    readonly inputField5: FieldDefinition<FieldModel>;
    readonly inputField6: FieldDefinition<FieldModel>;
    readonly inputField7: FieldDefinition<FieldModel>;
    readonly inputField8: FieldDefinition<FieldModel>;
    readonly inputField9: FieldDefinition<FieldModel>;
    readonly inputField10: FieldDefinition<FieldModel>;

    public getInputField1() {
        return this.get<FieldModel>(this.inputField1);
    }

    public getInputField2() {
        return this.get<FieldModel>(this.inputField2);
    }
}