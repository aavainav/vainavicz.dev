import { mount } from "@vue/test-utils";
import { describe, expect, it, beforeEach } from "vitest";
import { createPinia, setActivePinia } from "pinia";
import { createRouter, createWebHistory } from "vue-router";
import FieldString from "../components/field-string.vue";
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
    store.setFormModel(TestFormModel.initialize("Test Form"));
});

describe("FieldString", () => {
    it("renders an input element", () => {
        const wrapper = mount(FieldString, {
            global: { plugins: [pinia, router] },
            props: { fieldModel: store.formModel.pages["testPage"].sections["testSection"].fields["testField1"] }
        });
        expect(wrapper.find("input").exists()).toBe(true);
    });

    it("updates value when input changes", async () => {
        const wrapper = mount(FieldString, {
            global: { plugins: [pinia, router] },
            props: { fieldModel: store.formModel.pages["testPage"].sections["testSection"].fields["testField1"] }
        });
        const input = wrapper.find("input");
        await input.setValue("test");
        expect(wrapper.props().fieldModel.value).toBe("test");
    });
});