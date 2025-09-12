import { defineStore } from "pinia";

import FieldModel, { FieldType } from "../models/field";
import FormModel from "../models/form";
import RulesManager from "../models/validation/rules-manager";
import { IRuleViolation } from "../models/validation/rule-violation";
import { serialize } from "../utilities/serialization";
import { ifObjectEmpty } from "../utilities/throw";

export const useFormStore = defineStore("form", {
    state: () => ({
        formModel: {} as FormModel,
        json: "",
        rulesManager: new RulesManager(),
    }),
    actions: {
        setFormModel(formModel: FormModel) {
            ifObjectEmpty(formModel, "formModel");

            this.formModel = formModel;
        }, 
        updateFieldValue<T extends FieldType = FieldType>(field: FieldModel<T>, value: any): Array<IRuleViolation> {
            ifObjectEmpty(field, "field");

            const violations = field.rules.flatMap(rule => rule.validate(value));

            if (violations.length > 0) {
                return violations;
            }
            
            // TODO: different way to find field?
            this.formModel.pages.forEach(page => {
                page.sections.forEach(section => {
                    section.fields.forEach(f => {
                        if (f.id === field.id) {
                            f.value = value;
                        }
                    });
                });
            });

            // Return empty array if no violations
            return [];
        }
    },
    getters: {
        getRulesManager: (state) => state.rulesManager,
        getFormModel: (state) => state.formModel,
        getJson: (state) => { return serialize(state.formModel); }
    }
});