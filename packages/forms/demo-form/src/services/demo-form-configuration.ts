/* import { markRaw } from "vue";
import { IFormConfiguration } from "@forms/core";
import { DemoFormModel } from "../models/demo-form";
import { FirstPageModel } from "../models/first-page/first-page";
import { SecondPageModel } from "../models/second-page/second-page";

import DemoForm from "../components/demo-form.vue";

export const formConfiguration: IFormConfiguration = {
    id: crypto.randomUUID(),
    actions: [
        { label: "Add First Page", formAction: (formModel) => formModel.addPage("firstPage", FirstPageModel.create("First Page", false)) },
        { label: "Add Second Page", formAction: (formModel) => formModel.addPage("secondPage", SecondPageModel.create("Second Page", false)) }
    ],
    formComponent: { 
        component: markRaw(DemoForm),
        props: { getFormModel: () => DemoFormModel.create("Demo Form") }
    }
}; */