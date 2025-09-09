import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { createPinia, setActivePinia } from "pinia";
import { createRouter, createWebHistory } from "vue-router";
import FieldString from "../components/field-string.vue";
import FieldModel, { FieldType } from "../models/field";
import { useFormStore } from "../stores/form";

import { TestFormModel } from "./test-form-model";

// Create a router instance (add routes as needed)
const router = createRouter({
  history: createWebHistory(),
  routes: [
     { path: "/", component: FieldString } // example route
  ],
});

setActivePinia(createPinia());
const store = useFormStore();
store.setFormModel(TestFormModel.initialize("Test Form"));

describe("FieldString", () => {
  it("renders an input element", () => {
    store.setFormModel(TestFormModel.initialize("Test Form"));

    const wrapper = mount(FieldString, {
      global: { plugins: [router, createPinia()] },
      props: { fieldModel: store.formModel.pages["testPage"].sections["testSection"].fields["testField1"] as FieldModel<FieldType.String> }
    });
    // Check if an input exists
    expect(wrapper.find("input").exists()).toBe(true);
  });

  it("updates value when input changes", async () => {
    store.setFormModel(TestFormModel.initialize("Test Form"));

    const wrapper = mount(FieldString, {
      global: { plugins: [router, createPinia()] },
      props: { fieldModel: store.formModel.pages["testPage"].sections["testSection"].fields["testField1"] as FieldModel<FieldType.String> }
    });

    const input = wrapper.find("input");
    await input.setValue("test");
    
    expect(input.element.value).toBe("test");
  });
});