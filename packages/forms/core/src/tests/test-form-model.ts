
import FormModel, { FormStatus, FormType, IForm } from "../models/form";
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
    fields: Record<string, FieldModel<FieldTypeMap[FieldType]>>;
}

class TestPageModel extends PageModel implements ITestPage {
    constructor(page: ITestPage) {
        super(page);
    }

    get path(): string {
        return "testForm.pages.testPage";
    }

    get testSection(): TestSectionModel {
        return <TestSectionModel>this.sections["testSection"];
    }
}

class TestSectionModel extends SectionModel implements ITestSection {
    constructor(section: ITestSection) {
        super(section);
    }

    get path(): string {
        return "testForm.pages.testPage.sections.testSection";
    }

    get testField1(): FieldModel<FieldType.String> {
        return <FieldModel<FieldType.String>>this.fields["testField1"];
    }

    get testField2(): FieldModel<FieldType.Boolean> {
        return <FieldModel<FieldType.Boolean>>this.fields["testField2"];
    }

    get testField3(): FieldModel<FieldType.String> {
        return <FieldModel<FieldType.String>>this.fields["testField3"];
    }
}

export default class TestFormModel extends FormModel implements ITestForm {    
    constructor(form: ITestForm) {
        super(form);
    }

    get testPage(): TestPageModel {
        return <TestPageModel>this.pages["testPage"];
    }

    static create(title: string): TestFormModel {        
        const section = SectionModel.initialize<TestSectionModel>(
            TestSectionModel,
            { 
                id: "testSection", 
                title: "Test Section",
                fields: {
                    "testField1": FieldModel.initialize<FieldType.String>({ id: "testField1", title: "Test Field 1", type: FieldType.String, rules: [ new RequiredFieldRule(), new MaxLengthFieldRule(0, 5) ] }),
                    "testField2": FieldModel.initialize<FieldType.Boolean>({ id: "testField2", title: "Test Field 2", type: FieldType.Boolean }),
                    "testField3": FieldModel.initialize<FieldType.String>({ id: "testField3", title: "Test Field 3", type: FieldType.String, rules: [ new MaxLengthFieldRule(0, 10) ] }),
                    "testDropdownField": FieldModel.initialize<FieldType.Dropdown>(
                        { 
                            id: "childDropdownField", 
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
                    "testDropdownField2": FieldModel.initialize<FieldType.Dropdown>(
                        { 
                            id: "parentDropdownField", 
                            title: "Test Dropdown Field 2", 
                            type: FieldType.Dropdown,
                            childDropdownId: "childDropdownField", 
                            dropdownItems: [
                                { code: "A", description: "Parent A" },
                                { code: "B", description: "Parent B" }
                            ] 
                        }
                    )
                }
            }
        );
        const page = PageModel.initialize<TestPageModel>(
            TestPageModel,
            { 
                id: "testPage", 
                title: "Test Page", 
                pageNumber: 1, 
                sections: {
                    [section.id]: section
                }    
            }
        );

        const form = FormModel.initialize<TestFormModel>(
            TestFormModel,
            { 
                id: "testForm",
                title: "Test Form",
                status: FormStatus.Draft,
                type: FormType.Crash,
                version: 1,
                pages: {
                    [page.id]: page
                }
            }
        );

        return form;
    }
}