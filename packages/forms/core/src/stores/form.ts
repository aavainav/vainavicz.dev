
import { FieldModel, FieldType } from "../models/field";
import { FormModel } from "../models/form";
import { defineStore } from "pinia";

export const useFormStore = defineStore("form", {
    state: () => ({
        formModel: {} as FormModel
    }),
    actions: {
        setFormModel(formModel: FormModel) {
            this.formModel = formModel;
        },
        /* addPage() {
            this.formModel.addPage();
        },
        removePage(pageId: string) {
            this.formModel.removePage(pageId);
        }, */
        updateFieldValue<T extends FieldType = FieldType>(field: FieldModel<T>, value: any) {
            // TODO: Optimize this lookup
            for (const page of Object.values(this.formModel.pages)) {
                for (const section of Object.values(page.sections)) {
                    for (const targetField of Object.values(section.fields)) {
                        if (field.id === targetField.id) {
                            targetField.value = value;
                            return;
                        }
                    }
                }
            }
        }
    }
});