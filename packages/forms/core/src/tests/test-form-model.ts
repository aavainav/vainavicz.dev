
import FormModel, { IForm, FormStatus, FormType } from "../models/form";
import PageModel, { IPage } from "../models/page";
import FieldModel, { FieldType } from "../models/field";
import SectionModel, { ISection } from "../models/section";

interface ITestForm extends IForm {
    // This is needed to instantiate the form.
}

interface ITestForm extends IForm {
    // This is needed to instantiate the form.
}

interface ITestPage extends IPage {
    // This is needed to instantiate the page.
}

interface ITestSection extends ISection {
    // This is needed to instantiate the section.
}

class TestPageModel extends PageModel implements ITestPage {
    constructor(page: ITestPage) {
        super(page);
    }

    getPath(): string {
        return "/test-page";
    }
}

class TestSectionModel extends SectionModel implements ITestSection {
    constructor(section: ITestSection) {
        super(section);
    }

    getPath(): string {
        return "/test-section";
    }
}

export default class TestFormModel extends FormModel implements ITestForm {    
    constructor(form: ITestForm) {
        super(form);
    }

    static initialize(title: string): TestFormModel {        
        const testField1 = FieldModel.initialize<FieldType.String>("testField1", "Test Field 1", FieldType.String);
        const testField2 = FieldModel.initialize<FieldType.Boolean>("testField2", "Test Field 2", FieldType.Boolean);
        const testField3 = FieldModel.initialize<FieldType.String>("testField3", "Test Field 3", FieldType.String);

        const section = TestSectionModel.initialize("testSection", "Test Section");
        section.fields.set(testField1.name, testField1);
        section.fields.set(testField2.name, testField2);
        section.fields.set(testField3.name, testField3);
        
        const page = TestPageModel.initialize("testPage", "Test Page");
        page.sections.set(section.name, section);

        const form = new TestFormModel({
            id: crypto.randomUUID(),
            name: "testForm",
            title,
            status: FormStatus.draft,
            type: FormType.crash,
            version: 1,
            pages: new Map<string, PageModel>()
        });

        form.pages.set(page.name, page);

        return form;
    }
}