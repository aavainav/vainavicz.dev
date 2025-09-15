import { defineStore } from "pinia";

import FieldModel, { FieldType, FieldTypeMap } from "../models/field";
import FormModel from "../models/form";
import RulesManager from "../models/validation/rules-manager";
import { serialize } from "../utilities/serialization";
import { ifObjectEmpty } from "../utilities/throw";

export const useFormStore = defineStore("form", {
    state: () => ({
        formModel: {} as FormModel,
        fieldMap: new Map<string, FieldModel<FieldTypeMap[FieldType]>>(),
        json: "",
        rulesManager: undefined as RulesManager | undefined,
    }), 
    actions: {
        initializeFormModel(formModel: FormModel) {
            ifObjectEmpty(formModel, "formModel"); 

            this.formModel = formModel;

            formModel.pages.forEach(page => {
                page.sections.forEach(section => {
                    section.fields.forEach(field => {
                        this.fieldMap.set(field.id, field);
                    });
                });
            });

            this.rulesManager = new RulesManager(formModel);

            // Initial validation pass when the form is loaded.
            this.rulesManager.validate();
        }, 
        updateFieldValue<T extends FieldTypeMap[FieldType] = FieldTypeMap[FieldType]>(field: FieldModel<T>, value: any): void {
            ifObjectEmpty(field, "field");

            const existingField = this.fieldMap.get(field.id);
            if (existingField) {
                existingField.value = value;
                this.rulesManager?.verify(existingField, existingField.rules.flatMap(rule => rule.validate(existingField)));
            }
        }
    },
    getters: {
        getRulesManager: (state) => state.rulesManager,
        getFieldById: (state) => {
            return (id: string) => {
                return state.fieldMap.get(id);
            };
        },
        getFormModel: (state) => state.formModel,
        getJson: (state) => { return serialize(state.formModel); }
    }
});