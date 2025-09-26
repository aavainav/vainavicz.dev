import { mount } from "@vue/test-utils";
import { describe, expect, it, beforeEach } from "vitest";
import { createPinia, setActivePinia } from "pinia";
import { createRouter, createWebHistory } from "vue-router";
import FieldBoolean from "../components/field-boolean.vue";
import FieldModel, { FieldType } from "../models/field";
import { useFormStore } from "../stores/form";
import TestFormModel from "./test-form-model";

// TODO: Return mock error component.
const router = createRouter({
    history: createWebHistory(),
    routes: [
        { path: "/", component: FieldBoolean }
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

describe("FieldBoolean", () => {
    it("renders a field boolean component", () => {
        const formModel = store.formModel as TestFormModel;
        expect(formModel).toBeDefined();

        const wrapper = mount(FieldBoolean, {
            global: { plugins: [pinia, router] },
            props: { fieldModel: formModel?.testPage.testSection.testField2 }
        });

        const props = wrapper.props() as { fieldModel: FieldModel<FieldType.Boolean> };
        expect(props.fieldModel).toBeDefined();
        expect(props.fieldModel.type).toBe(FieldType.Boolean);
        expect(props.fieldModel.title).toBe("Test Field 2");

        expect(props.fieldModel.value).toBe(undefined);
    });

    it("updates value when input changes", async () => {
        const formModel = store.formModel as TestFormModel;
        expect(formModel).toBeDefined();

        const wrapper = mount(FieldBoolean, {
            global: { plugins: [pinia, router] },
            props: { fieldModel: formModel?.testPage.testSection.testField2 }
        });
        const input = wrapper.find("input");
        await input.setValue(true);

        const props = wrapper.props() as { fieldModel: FieldModel<FieldType.Boolean> };
        expect(props.fieldModel.value).toBe(true);
    });
});