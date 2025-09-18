
import FormModel, { IForm } from "../models/form";
import PageModel, { IPage } from "../models/page";
import FieldModel, { FieldType, FieldTypeMap } from "../models/field";
import SectionModel, { ISection } from "../models/section";
import MaxLengthFieldRule from "../models/validation/max-length-field-rule";
import RequiredFieldRule from "../models/validation/required-field-rule";

interface ITestForm extends IForm {
    // This is needed to instantiate the form.
}

interface ITestPage extends IPage {
    // This is needed to instantiate the page.
}

interface ITestSection extends ISection {
    // This is needed to instantiate the section.
    fields: Array<FieldModel<FieldTypeMap[FieldType]>>;
}

class TestPageModel extends PageModel implements ITestPage {
    constructor(page: ITestPage) {
        super(page);
    }

    get path(): string {
        return "testForm.pages.testPage";
    }
}

class TestSectionModel extends SectionModel implements ITestSection {
    constructor(section: ITestSection) {
        super(section);
    }

    get path(): string {
        return "testForm.pages.testPage.sections.testSection";
    }
}

export default class TestFormModel extends FormModel implements ITestForm {    
    constructor(form: ITestForm) {
        super(form);
    }

    static create(title: string): TestFormModel {        
        const testField1 = FieldModel.initialize<FieldType.String>("testField1", "Test Field 1", FieldType.String, [ new RequiredFieldRule(), new MaxLengthFieldRule(0, 5) ]);
        const testField2 = FieldModel.initialize<FieldType.Boolean>("testField2", "Test Field 2", FieldType.Boolean);
        const testField3 = FieldModel.initialize<FieldType.String>("testField3", "Test Field 3", FieldType.String, [ new MaxLengthFieldRule(0, 10) ]);

        const childField = FieldModel.initialize<FieldType.Dropdown>("childDropdownField", "Test Field 1", FieldType.Dropdown, [], undefined, [
            { code: "A1", description: "Item A1", parentCode: "A" },
            { code: "A2", description: "Item A2", parentCode: "A" },
            { code: "B1", description: "Item B1", parentCode: "B" },
            { code: "B2", description: "Item B2", parentCode: "B" }
        ]);

        const parentField = FieldModel.initialize<FieldType.Dropdown>("parentDropdownField", "Test Field 2", FieldType.Dropdown, [], childField.id, [
            { code: "A", description: "Parent A" },
            { code: "B", description: "Parent B" }
        ]);

        const section = SectionModel.initialize<TestSectionModel>(
            TestSectionModel,
            { id: "testSection", name: "Test Section", title: "Test Section", fields: [] }
        );
        section.fields.push(testField1);
        section.fields.push(testField2);
        section.fields.push(testField3);

        section.fields.push(childField);
        section.fields.push(parentField);

        const page = PageModel.initialize<TestPageModel>(
            TestPageModel,
            { id: "testPage", name: "Test Page", title: "Test Page", pageNumber: 1, sections: [] }
        );
        page.sections.push(section);

        const form = FormModel.initialize<TestFormModel>("testForm", title);

        form.pages.push(page);

        return form;
    }
}