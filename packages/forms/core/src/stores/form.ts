import { defineStore } from "pinia";

import FieldModel, { FieldType } from "../models/field";
import FormModel from "../models/form";
import { serialize } from "../utilities/serialization";
import { ifObjectEmpty } from "../utilities/throw";

export const useFormStore = defineStore("form", {
    state: () => ({
        formModel: {} as FormModel,
        json: ""
    }),
    actions: {
        setFormModel(formModel: FormModel) {
            ifObjectEmpty(formModel, "formModel");

            this.formModel = formModel;
        }, 
        updateFieldValue<T extends FieldType = FieldType>(field: FieldModel<T>, value: any) {
            ifObjectEmpty(field, "field");

            // TODO: update value
            this.formModel.pages.forEach(page => {
                page.sections.forEach(section => {
                    section.fields.forEach(f => {
                        if (f.id === field.id) {
                            f.value = value;
                        }
                    });
                });
            });
        }
    },
    getters: {
        toJSON: (state) => {
            return serialize(state.formModel);
        }
    }
});