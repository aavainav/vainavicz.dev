import { defineStore } from "pinia";

import FieldModel, { FieldType, FieldTypeMap } from "../models/field";
import FormModel from "../models/form";
import DropdownManager from "../models/dropdown/dropdown-manager";
import RulesManager from "../models/validation/rules-manager";
import { serialize } from "../utilities/serialization";
import { ifObjectEmpty } from "../utilities/throw";

export const useFormStore = defineStore("form", {
    state: () => ({
        formModel: {} as FormModel,
        fieldMap: new Map<string, FieldModel<FieldTypeMap[FieldType]>>(),
        json: "",
        rulesManager: undefined as RulesManager | undefined,
        dropdownManager: undefined as DropdownManager | undefined
    }), 
    actions: {
        initializeFormModel(formModel: FormModel) {
            ifObjectEmpty(formModel, "formModel"); 

            this.formModel = formModel;

            // Populate field map for easy field lookup.
            formModel.pages.forEach(page => {
                page.sections.forEach(section => {
                    section.fields.forEach(field => {
                        this.fieldMap.set(field.id, field);
                    });
                });
            });

            // Initialize managers.
            this.rulesManager = new RulesManager(formModel);
            this.dropdownManager = new DropdownManager(this.fieldMap);

            // Initial validation pass when the form is loaded.
            this.rulesManager.validate();
        }, 
        updateFieldValue<T extends FieldTypeMap[FieldType] = FieldTypeMap[FieldType]>(field: FieldModel<T>, value: any): void {
            ifObjectEmpty(field, "field");

            const targetField = this.fieldMap.get(field.id);
            if (targetField) {
                targetField.value = value;
                this.rulesManager?.verify(targetField, targetField.rules.flatMap(rule => rule.validate(targetField)));

                if (targetField.type === FieldType.Dropdown && targetField.childDropdownId) {
                    // Update dependent dropdowns if applicable.
                    const childField = this.fieldMap.get(targetField.childDropdownId);
                    if (childField) {
                        const filteredItems = this.dropdownManager?.filterItemsByParent(value, childField.dropdownItems);
                        childField.dropdownItems.splice(0, childField.dropdownItems.length, ...(filteredItems || []));
                    }
                }  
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