import { defineStore } from "pinia";

import FieldModel, { FieldType, FieldTypeMap } from "../models/field";
import { IFieldMapEntry } from "../models/field-map-entry";
import FormModel from "../models/form";
import DropdownManager from "../models/dropdown/dropdown-manager";
import RulesManager from "../models/validation/rules-manager";
import { serialize } from "../utilities/serialization";
import { ifNullOrUndefined, ifObjectEmpty } from "../utilities/throw";

export const useFormStore = defineStore("form", {
    state: () => ({
        formModel: undefined as FormModel | undefined,
        fieldMap: new Map<string, IFieldMapEntry>(),
        rulesManager: undefined as RulesManager | undefined,
        dropdownManager: undefined as DropdownManager | undefined
    }), 
    actions: {
        initializeFormModel(formModel: FormModel) {
            ifObjectEmpty(formModel, "formModel"); 

            this.formModel = formModel;

            // Populate field map for easy field lookup.
            Object.values(this.formModel.pages).forEach(page => {
                Object.values(page.sections).forEach(section => {
                    Object.values(section.fields).forEach(field => {
                        this.fieldMap.set(field.id, { field: field, input: null });
                    });
                });
            });

            // Initialize managers.
            this.rulesManager = new RulesManager(formModel);
            this.dropdownManager = new DropdownManager(this.fieldMap);

            // Initial validation pass when the form is loaded.
            this.rulesManager.validate();
        },
        removePage(pageId: string): void {
            this.formModel?.removePage(pageId);
        },
        setFocusToField(fieldId: string): void {
            ifNullOrUndefined(fieldId, "fieldId");

            const entry = this.fieldMap.get(fieldId);
            if (entry?.input) {
                entry.input.focus();
            }
        },
        setFieldHasFocus(fieldId: string | undefined, hasFocus: boolean): void {
            ifNullOrUndefined(fieldId, "fieldId");

            if (fieldId === undefined) return;

            const entry = this.fieldMap.get(fieldId);
            if (entry) {
                entry.field.hasFocus = hasFocus;
            }
        },
        setFieldInputRef(fieldId: string, input: HTMLInputElement | null): void {
            ifNullOrUndefined(fieldId, "fieldId");

            const entry = this.fieldMap.get(fieldId);
            if (entry) {
                entry.input = input;
            }
        },
        unloadForm() {
            this.formModel = undefined;
            this.fieldMap.clear();
            this.rulesManager = undefined;
            this.dropdownManager = undefined;
        }, 
        updateFieldValue<T extends FieldTypeMap[FieldType] = FieldTypeMap[FieldType]>(field: FieldModel<T>, value: any): void {
            ifObjectEmpty(field, "field");

            const targetField = this.fieldMap.get(field.id)?.field;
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
            return (key: string | undefined) => {
                if (key === undefined || key === "") return undefined;
                return state.fieldMap.get(key)?.field;
            };
        },
        getFieldIsDirty: (state) => {
            return (key: string | undefined) => {
                if (key === undefined || key === "") return false;
                return state.fieldMap.get(key)?.field.isDirty ?? false;
            };
        },
        getFieldMap: (state) => state.fieldMap,
        getFormModel: (state) => state.formModel,
        getInputFieldByKey: (state) => {
            return (key: string | undefined) => {
                if (key === undefined || key === "") return undefined;
                return state.fieldMap.get(key)?.input;
            };
        },
        getJson: (state) => {
            const json = serialize(state.formModel!); 
            console.log(json);
            return json;
        }
    }
});