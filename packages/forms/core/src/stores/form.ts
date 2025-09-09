import { defineStore } from "pinia";

import FieldModel, { FieldType } from "../models/field";
import FormModel from "../models/form";
import { ifObjectEmpty } from "../utilities/throw";

export const useFormStore = defineStore("form", {
    state: () => ({
        formModel: {} as FormModel
    }),
    actions: {
        setFormModel(formModel: FormModel) {
            ifObjectEmpty(formModel, "formModel");

            this.formModel = formModel;
        }, 
        updateFieldValue<T extends FieldType = FieldType>(field: FieldModel<T>, value: any) {
            ifObjectEmpty(this.formModel, "formModel");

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
    },
    getters: {
    }
});