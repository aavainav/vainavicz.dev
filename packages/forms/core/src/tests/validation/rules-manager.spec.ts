import { describe, expect, it, beforeEach } from "vitest";
import { createPinia, setActivePinia } from "pinia";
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

// TODO:: Add more tests for RulesManager methods.
describe("RulesManager", () => {
    it("addViolations", () => {
        const rulesManager = store.getRulesManager!;
        expect(rulesManager).toBeDefined();

        // Test adding the same violation twice. It should not create duplicates.
        const violations = [
            { field: { id: "0", name: "testField3", title: "Test Field 3", type: "string", value: null, rules: [] }, message: "This field is required." },
            { field: { id: "0", name: "testField4", title: "Test Field 4", type: "string", value: null, rules: [] }, message: "This field is required." }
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
            { field: { id: "testField5", name: "Test Field 5", title: "Test Field 5", type: "string", value: null, rules: [] }, message: "This field is required." },
            { field: { id: "testField6", name: "Test Field 6", title: "Test Field 6", type: "string", value: null, rules: [] }, message: "This field is required." }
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
        const rulesManager = store.getRulesManager!;
        expect(rulesManager).toBeDefined();
    
        // TODO: Add a test for verify.
    });
});