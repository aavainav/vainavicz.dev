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
        rulesManager: undefined as RulesManager | undefined,
        dropdownManager: undefined as DropdownManager | undefined
    }), 
    actions: {
        initializeFormModel(formModel: FormModel) {
            ifObjectEmpty(formModel, "formModel"); 

            this.formModel = formModel;

            // Populate field map for easy field lookup.
            this.formModel.pages.forEach(page => {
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
        unloadForm() {
            this.formModel = {} as FormModel;
            this.fieldMap.clear();
            this.rulesManager = undefined;
            this.dropdownManager = undefined;
        }, 
        updateFieldValue<T extends FieldTypeMap[FieldType] = FieldTypeMap[FieldType]>(field: FieldModel<T>, value: any): void {
            ifObjectEmpty(field, "field");

            const targetField = this.fieldMap.get(field.id);
            if (targetField) {
                targetField.value = value;
                targetField.isDirty = true;
                this.rulesManager?.verify(targetField, targetField.rules.flatMap(rule => rule.validate(targetField)));

                if (targetField.type === FieldType.Dropdown && targetField.childDropdownId) {
                    this.dropdownManager?.filterItemsByParent(targetField.childDropdownId, value);
                }  
            }
        },
        validate(): void {
            this.rulesManager?.validate();
        }
    },
    getters: {
        getRulesManager: (state) => state.rulesManager,
        getFieldByKey: (state) => {
            return (key: string) => {
                return state.fieldMap.get(key);
            };
        },
        getFieldMap: (state) => state.fieldMap,
        getFormModel: (state) => state.formModel,
        getJson: (state) => { return serialize(state.formModel); }
    }
});