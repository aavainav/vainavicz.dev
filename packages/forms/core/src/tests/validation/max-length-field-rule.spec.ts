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
            props: { fieldModel: <FieldModel<FieldType.String>>store.formModel.pages.get("testPage")!.sections.get("testSection")!.fields.get("testField3") }
        });

        const props = wrapper.props() as { fieldModel: FieldModel<FieldType.String> };
        const rulesManager = store.getRulesManager!;

        let violations = rulesManager.getViolations(props.fieldModel);
        const message = "This field exceeds the maximum length of {maxLength} char(s).";
        const length = (props.fieldModel.value as string).length;

        let violation = violations.find(v => v.message === message.replace("{maxLength}", length.toString()));
        expect(violation).toBeDefined();
        expect(violations.length).toBe(1);
        expect(violation?.message).toBe(message.replace("{maxLength}", length.toString()));
    });
});