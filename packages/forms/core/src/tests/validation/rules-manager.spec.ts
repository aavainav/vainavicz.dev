import { mount } from "@vue/test-utils";
import { describe, expect, it, beforeEach } from "vitest";
import { createPinia, setActivePinia } from "pinia";
import { createRouter, createWebHistory } from "vue-router";
import FieldString from "../../components/field-string.vue";
import FieldModel, { FieldType } from "../../models/field";
import { RuleViolationSeverity } from "../../models/validation/rule-violation";
import { useFormStore } from "../../stores/form";
import TestFormModel from ".././test-form-model";

// TODO: Return mock error component.
const router = createRouter({
    history: createWebHistory(),
    routes: [
        { path: "/", component: FieldString }
    ],
});

let store: ReturnType<typeof useFormStore>;
let pinia: ReturnType<typeof createPinia>;

beforeEach(() => {
    pinia = createPinia();
    setActivePinia(pinia);
    store = useFormStore();
    store.initializeFormModel(TestFormModel.create("Test Form"));
});

// TODO:: Add more tests for RulesManager methods.
describe("RulesManager", () => {
    it("addViolations", () => {
        const rulesManager = store.getRulesManager!;
        expect(rulesManager).toBeDefined();

        // Test adding the same violation twice. It should not create duplicates.
        const violations = [
            { field: { id: "0", name: "testField3", title: "Test Field 3", type: "string", value: undefined, rules: [], parentDropdownId: undefined, dropdownItems: [] }, message: "This field is required.", severity: RuleViolationSeverity.Error },
            { field: { id: "0", name: "testField4", title: "Test Field 4", type: "string", value: undefined, rules: [], parentDropdownId: undefined, dropdownItems: [] }, message: "This field is required.", severity: RuleViolationSeverity.Error }
        ];

        rulesManager.addViolations(violations);
        expect(rulesManager.getViolations()).toBeDefined();
        expect(rulesManager.getViolations()).toHaveLength(2);
    });

    it("getViolations", () => {
        const rulesManager = store.getRulesManager!;
        expect(rulesManager).toBeDefined();

        const violations = rulesManager.getViolations();
        expect(violations).toBeDefined();
        expect(violations).toHaveLength(1);
    });

    it("getViolationsByFieldId", () => {
        const rulesManager = store.getRulesManager!;
        expect(rulesManager).toBeDefined();

        // Clear existing violations and add a known violation.
        rulesManager.clearViolations();
        const violations = [
            { field: { id: "testField5", name: "Test Field 5", title: "Test Field 5", type: "string", value: null, rules: [], parentDropdownId: undefined, dropdownItems: [] }, message: "This field is required.", severity: RuleViolationSeverity.Error },
            { field: { id: "testField6", name: "Test Field 6", title: "Test Field 6", type: "string", value: null, rules: [], parentDropdownId: undefined, dropdownItems: [] }, message: "This field is required.", severity: RuleViolationSeverity.Error }
        ];
        rulesManager.addViolations(violations);
        expect(rulesManager.getViolations()).toHaveLength(2);

        const field5Violations = rulesManager.getViolationsByFieldId("testField5");
        expect(field5Violations).toBeDefined();
        expect(field5Violations).toHaveLength(1);
        expect(field5Violations[0].field.id).toBe("testField5");
    });

    it("hasViolations", () => {
        const rulesManager = store.getRulesManager!;
        expect(rulesManager).toBeDefined();

        // TODO: Add a test for hasViolations.
    });

     it("validate", () => {
        const rulesManager = store.getRulesManager!;
        expect(rulesManager).toBeDefined();

        // When the store is initialized, an initial validation pass is done.
        // The test form has one required field, so there should be one violation.
        rulesManager.validate();
        expect(rulesManager.getViolations()).toBeDefined();
        expect(rulesManager.getViolations()).toHaveLength(1);
    });

    it("verify", () => {
        const wrapper = mount(FieldString, {
            global: { plugins: [pinia, router] },
            props: { fieldModel: <FieldModel<FieldType.String>>store.formModel?.pages
                        .find(page => page.id === "testPage")!.sections
                        .find(section => section.id === "testSection")!.fields
                        .find(field => field.id === "testField1") }
        });

        const rulesManager = store.getRulesManager!;
        expect(rulesManager).toBeDefined();
    
        rulesManager.validate();
        expect(rulesManager.getViolations()).toBeDefined();
        expect(rulesManager.getViolations()).toHaveLength(1);

        const props = wrapper.props() as { fieldModel: FieldModel<FieldType.String> };
        let field = store.getFieldByKey(props.fieldModel.id);
        expect(field).toBeDefined();
        expect(field!.value).toBe(undefined);

        // Update the field value to a non-empty value, which should clear the violation(s).
        store.updateFieldValue(field!, "12345");
        expect(rulesManager.getViolations()).toHaveLength(0);

        // Update the field value to another non-empty value, which should return violations.
        store.updateFieldValue(field!, "123456");
        expect(rulesManager.getViolations()).toHaveLength(1);

        // Update the field value to empty, which should return just a required violation.
        store.updateFieldValue(field!, "");
        const violations = rulesManager.getViolations();
        expect(violations).toHaveLength(1);
        expect(violations[0].message).toBe("This field is required.");
    });
});