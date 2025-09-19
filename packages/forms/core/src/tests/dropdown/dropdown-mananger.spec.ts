import { describe, expect, it, beforeEach } from "vitest";
import { createPinia, setActivePinia } from "pinia";
import FieldModel, { FieldType } from "../../models/field";
import { useFormStore } from "../../stores/form";
import TestFormModel from ".././test-form-model";

let store: ReturnType<typeof useFormStore>;
let pinia: ReturnType<typeof createPinia>;

beforeEach(() => {
    pinia = createPinia();
    setActivePinia(pinia);
    store = useFormStore();
    store.initializeFormModel(TestFormModel.create("Test Form"));
});

describe("DropdownManager", () => {
    it("filterItems", () => {
        // TODO: Implement test for filterItems method.
    });

    it("filterItemsByParent", () => {
        const dropdownManager = store.dropdownManager!;
        expect(dropdownManager).toBeDefined();

        const fieldMap = store.getFieldMap;
        expect(fieldMap).toBeDefined();

        let parentField: FieldModel<FieldType.Dropdown> | undefined;
        let childField: FieldModel<FieldType.Dropdown> | undefined;

        // TODO: better way to get the fields?
        fieldMap.forEach(fieldMapEntry => { 
            if (fieldMapEntry.field.type === FieldType.Dropdown) {
                if (fieldMapEntry.field.id === "parentDropdownField") {
                    parentField = fieldMapEntry.field as FieldModel<FieldType.Dropdown>;
                } else if (fieldMapEntry.field.id === "childDropdownField") {
                    childField = fieldMapEntry.field as FieldModel<FieldType.Dropdown>;
                }
            }
        });

        expect(parentField).toBeDefined();
        expect(childField).toBeDefined();
        
        if (!parentField || !childField) return;
        if (!parentField.id || !childField.id) return;

        // Test filtering items by parent code
        dropdownManager.filterItemsByParent(childField.id, "A");
        expect(childField.dropdownItems).toHaveLength(2);
        expect(childField.dropdownItems[0].code).toBe("A1");
        expect(childField.dropdownItems[0].description).toBe("Item A1");
        expect(childField.dropdownItems[1].code).toBe("A2");
        expect(childField.dropdownItems[1].description).toBe("Item A2");

        dropdownManager.filterItemsByParent(childField.id, "B");
        expect(childField.dropdownItems).toHaveLength(2);
        expect(childField.dropdownItems[0].code).toBe("B1");
        expect(childField.dropdownItems[0].description).toBe("Item B1");
        expect(childField.dropdownItems[1].code).toBe("B2");
        expect(childField.dropdownItems[1].description).toBe("Item B2");

        dropdownManager.filterItemsByParent(childField.id, "");
        expect(childField.dropdownItems).toHaveLength(4);
        expect(childField.dropdownItems[0].code).toBe("A1");
        expect(childField.dropdownItems[0].description).toBe("Item A1");
        expect(childField.dropdownItems[1].code).toBe("A2");
        expect(childField.dropdownItems[1].description).toBe("Item A2");
        expect(childField.dropdownItems[2].code).toBe("B1");
        expect(childField.dropdownItems[2].description).toBe("Item B1");
        expect(childField.dropdownItems[3].code).toBe("B2");
        expect(childField.dropdownItems[3].description).toBe("Item B2");
    });
});