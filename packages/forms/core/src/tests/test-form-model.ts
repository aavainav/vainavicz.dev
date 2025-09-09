
import FormModel, { IForm } from "../models/form";
import PageModel from "../models/page";
import SectionModel from "../models/section";
import FieldModel, { FieldType } from "../models/field";

// Mock section and field types
interface ITestSection {
    id: string;
    title: string;
    parentId: string | null;
    fields: Record<string, any>;
}

interface ITestPage {
    id: string;
    parentId: string | null;
    title: string;
    pageNumber: number;
    sections: Record<string, ITestSection>;
}

export interface ITestForm extends IForm {
    pages: Record<string, ITestPage>;
}

export class TestFormModel extends FormModel {
    constructor(form: ITestForm) {
        super(form);
    }

    static initialize(title: string): ITestForm {
        let form = FormModel.initialize(title);
        let page = PageModel.initialize("Test Page", form.id);
        let section = SectionModel.initialize("Test Section", page.id);
        let testField1 = FieldModel.initialize("Test Field 1", FieldType.String, section.id);
        
        return {
            ...form,
            pages: {
                ["testPage"]: {
                    ...page,
                    sections: {
                        ["testSection"]: {
                            ...section,
                            fields: {
                                ["testField1"]: testField1
                            }
                        }
                    }
                }
            }
        };
    }
}