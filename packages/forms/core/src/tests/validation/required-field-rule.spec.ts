import { mount } from "@vue/test-utils";
import { describe, expect, it, beforeEach } from "vitest";
import { createPinia, setActivePinia } from "pinia";
import { createRouter, createWebHistory } from "vue-router";
import FieldString from "../../components/field-string.vue";
import FieldModel, { FieldType } from "../../models/field";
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

describe("RequiredFieldRule", () => {
    it("validates required string fields", () => {
        const wrapper = mount(FieldString, {
            global: { plugins: [pinia, router] },
            props: { fieldModel: <FieldModel<FieldType.String>>store.formModel.pages
                        .find(page => page.name === "testPage")!.sections
                        .find(section => section.name === "testSection")!.fields
                        .find(field => field.name === "testField1") }
        });

        const props = wrapper.props() as { fieldModel: FieldModel<FieldType.String> };
        const rulesManager = store.getRulesManager!;

        // Initial validation should show the required field violation.
        let field = store.getFieldByKey(props.fieldModel.id)!;
        expect(field).toBeDefined();
        expect(field.value).toBe(undefined);
        
        let violations = rulesManager.getViolationsByFieldId(field.id);
        let violation = violations.find(v => v.message === "This field is required.");
        expect(violation).toBeDefined();
        expect(violations.length).toBe(1);
        expect(violation?.message).toBe("This field is required.");
    });
});