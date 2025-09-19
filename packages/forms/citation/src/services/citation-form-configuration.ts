import { markRaw } from "vue";
import { IFormConfiguration } from "@forms/core";
import { CitationFormModel } from "../models/citation-form";
import { FrontPageModel } from "../models/front-page/front-page";

import DemoForm from "../components/demo-form.vue";

export const formConfiguration: IFormConfiguration = {
    id: crypto.randomUUID(),
    actions: [
        { label: "Add Front Page", formAction: (formModel) => formModel.addPage(FrontPageModel.create("frontPage", "Front Page")) }
    ],
    formComponent: { 
        component: markRaw(DemoForm),
        props: { formModel: CitationFormModel.create("Citation Form") }
    }
}