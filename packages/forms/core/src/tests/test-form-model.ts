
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
        const section = SectionModel.initialize<TestSectionModel>(
            TestSectionModel,
            { 
                id: "testSection", 
                name: "Test Section", 
                title: "Test Section", 
                fields: [
                    FieldModel.initialize<FieldType.String>({ id: "testField1", name: "testField1", title: "Test Field 1", type: FieldType.String, rules: [ new RequiredFieldRule(), new MaxLengthFieldRule(0, 5) ] }),
                    FieldModel.initialize<FieldType.Boolean>({ id: "testField2", name: "testField2", title: "Test Field 2", type: FieldType.Boolean }),
                    FieldModel.initialize<FieldType.String>({ id: "testField3", name: "testField3", title: "Test Field 3", type: FieldType.String, rules: [ new MaxLengthFieldRule(0, 10) ] }),
                    FieldModel.initialize<FieldType.Dropdown>(
                        { 
                            id: "childDropdownField", 
                            name: "testDropdownField",
                            title: "Test Dropdown Field 1",
                            type: FieldType.Dropdown,
                            dropdownItems: [
                                { code: "A1", description: "Item A1", parentCode: "A" },
                                { code: "A2", description: "Item A2", parentCode: "A" },
                                { code: "B1", description: "Item B1", parentCode: "B" },
                                { code: "B2", description: "Item B2", parentCode: "B" }
                            ] 
                        }  
                    ),
                    FieldModel.initialize<FieldType.Dropdown>(
                        { 
                            id: "parentDropdownField", 
                            name: "testDropdownField2", 
                            title: "Test Dropdown Field 2", 
                            type: FieldType.Dropdown,
                            childDropdownId: "childDropdownField", 
                            dropdownItems: [
                                { code: "A", description: "Parent A" },
                                { code: "B", description: "Parent B" }
                            ] 
                        }
                    )
                ] 
            }
        );
        const page = PageModel.initialize<TestPageModel>(
            TestPageModel,
            { 
                id: "testPage", name: "Test Page", title: "Test Page", pageNumber: 1, sections: [
                    section
                ] 
            }
        );
        page.sections.push(section);

        const form = FormModel.initialize<TestFormModel>("testForm", title);

        form.pages.push(page);

        return form;
    }
}