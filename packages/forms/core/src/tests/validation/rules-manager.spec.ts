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
    it("validate", () => {
        const rulesManager = store.getRulesManager!;
        expect(rulesManager).toBeDefined();

        // When the store is initialized, an initial validation pass is done.
        // The test form has one required field, so there should be one violation.
        rulesManager.validate();
        console.log(rulesManager.getViolations());
        expect(rulesManager.getViolations()).toBeDefined();
        expect(rulesManager.getViolations()).toHaveLength(1);
    });

    it("add violations", () => {
        const rulesManager = store.getRulesManager!;
        expect(rulesManager).toBeDefined();

        const violations = [
            { field: { id: "0", name: "testField3", title: "Test Field 3", type: "string", value: null, rules: [] }, message: "This field is required." },
            { field: { id: "0", name: "testField4", title: "Test Field 4", type: "string", value: null, rules: [] }, message: "This field is required." }
        ];

        rulesManager.addViolations(violations);
        expect(rulesManager.getViolations()).toBeDefined();
        expect(rulesManager.getViolations()).toHaveLength(3);
    });

    it("get violations", () => {
        const rulesManager = store.getRulesManager!;
        expect(rulesManager).toBeDefined();

        const violations = rulesManager.getViolations();
        console.log(violations);
        expect(violations).toBeDefined();
        expect(violations).toHaveLength(1);
    });
});