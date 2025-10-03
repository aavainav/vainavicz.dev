import { markRaw } from "vue";
import { IConfiguration, IDynamicComponent, IOptionAction } from "@forms/core";
import { IDemoForm } from "./models/demo-form";

import DemoForm from "./components/demo-form.vue";

export class DemoFormConfiguration implements IConfiguration {
    readonly id: string = crypto.randomUUID();
    readonly name: string = "Demo Form Configuration";

    actions: IOptionAction[];
    component: IDynamicComponent;

    initialize?(): void {
        // Initialization logic if needed
        this.actions = [
            { label: "Add First Page", action: (model) => model.addPage("frontPage", FrontPageModel.create("Front Page")) },
        ];

        this.component = { 
            component: markRaw(DemoForm),
            props: { getModel: () => ctor }
        };
    }
}