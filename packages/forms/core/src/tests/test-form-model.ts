
import FormModel, { IForm, FormStatus, FormType } from "../models/form";
import PageModel from "../models/page";
import SectionModel from "../models/section";
import FieldModel, { FieldType } from "../models/field";

export interface ITestForm extends IForm {
    pages: Record<string, PageModel>;
}

export default class TestFormModel extends FormModel implements ITestForm {
    constructor(form: ITestForm) {
        super(form);
    }

    static initialize(title: string): TestFormModel {        
        const testField1 = FieldModel.initialize("Test Field 1", FieldType.String, "sectionId");
        const testField2 = FieldModel.initialize("Test Field 2", FieldType.Boolean, "sectionId");
        const testField3 = FieldModel.initialize("Test Field 3", FieldType.Number, "sectionId");
        const section = new SectionModel({
                id: "sectionId",
                title: "Test Section",
                parentId: "pageId",
                fields: { testField1, testField2, testField3 }
            });
        const page = new PageModel({
                id: "pageId",
                title: "Test Page",
                parentId: "formId",
                pageNumber: 1,
                sections: { testSection: section }
            });
        const form = new TestFormModel({
                id: "formId",
                title: title,
                parentId: null,
                status: FormStatus.draft,
                type: FormType.crash,
                version: 1,
                pages: { testPage: page }
            });

        return form;
    }
}