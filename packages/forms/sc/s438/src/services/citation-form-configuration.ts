import { markRaw } from "vue";
import { IFormConfiguration } from "@forms/core";
import { CitationFormModel } from "../models/citation-form";
import { FrontPageModel } from "../models/front-page/front-page";
import { NoticePageModel } from "../models/notice-page/notice-page";

import CitationForm from "../components/citation-form.vue";

export const formConfiguration: IFormConfiguration = {
    id: crypto.randomUUID(),
    actions: [
        { label: "Add Front Page", formAction: (formModel) => formModel.addPage("frontPage", FrontPageModel.create("Front Page")) },
        { label: "Add Notice Page", formAction: (formModel) => formModel.addPage("noticePage", NoticePageModel.create("Notice Page")) }
    ],
    formComponent: { 
        component: markRaw(CitationForm),
        props: { getFormModel: () => CitationFormModel.create("Citation Form") }
    }
};