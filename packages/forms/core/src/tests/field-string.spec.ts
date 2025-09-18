import { mount } from "@vue/test-utils";
import { describe, expect, it, beforeEach } from "vitest";
import { createPinia, setActivePinia } from "pinia";
import { createRouter, createWebHistory } from "vue-router";
import FieldString from "../components/field-string.vue";
import FieldModel, { FieldType } from "../models/field";
import { useFormStore } from "../stores/form";
import TestFormModel from "./test-form-model";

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

describe("FieldString", () => {
    it("renders a field string component", () => {
        const wrapper = mount(FieldString, {
            global: { plugins: [pinia, router] },
            props: { fieldModel: <FieldModel<FieldType.String>>store.formModel.pages
                        .find(page => page.name === "testPage")!.sections
                        .find(section => section.name === "testSection")!.fields
                        .find(field => field.name === "testField1") }
        });

        const props = wrapper.props() as { fieldModel: FieldModel<FieldType.String> };
        expect(props.fieldModel.type).toBe(FieldType.String);
        expect(props.fieldModel.label).toBe("Test Field 1");

        expect(props.fieldModel.value).toBe(undefined);
    });
 
    it("updates value when input changes", async () => {
        const wrapper = mount(FieldString, {
            global: { plugins: [pinia, router] },
            props: { fieldModel: <FieldModel<FieldType.String>>store.formModel.pages
                        .find(page => page.name === "testPage")!.sections
                        .find(section => section.name === "testSection")!.fields
                        .find(field => field.name === "testField1") }
        });
        const input = wrapper.find("input");
        await input.setValue("test");

        const props = wrapper.props() as { fieldModel: FieldModel<FieldType.String> };
        expect(props.fieldModel.value).toBe("test");
    });
});