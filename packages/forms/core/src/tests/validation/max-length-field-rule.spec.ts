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

describe("MaxLengthFieldRule", () => {
    it("validates max length on string fields.", () => {
        const wrapper = mount(FieldString, {
            global: { plugins: [pinia, router] },
            props: { fieldModel: <FieldModel<FieldType.String>>store.formModel.pages
                        .find(page => page.name === "testPage")!.sections
                        .find(section => section.name === "testSection")!.fields
                        .find(field => field.name === "testField3") }
        });

        const props = wrapper.props() as { fieldModel: FieldModel<FieldType.String> };
        const rulesManager = store.getRulesManager!;
        expect(rulesManager).toBeDefined();

        // Initial validation should show no violations.
        let field = store.getFieldByKey(props.fieldModel.id)!;
        console.log(field);
        expect(field).toBeDefined();
        expect(field.value).toBe(undefined);

        // Set value to 11 chars, max length is 10.
        store.updateFieldValue(field, "12345678901");

        let violations = rulesManager.getViolationsByFieldId(field.id);
        let violation = violations.find(v => v.message === "This field exceeds the maximum length of 10 char(s).");
        expect(violation).toBeDefined();
        expect(violations.length).toBe(1);
    });
});