import { defineComponent, h, PropType } from "vue";
import { IDropzone } from "../models/import/dropzone";
import { DropzoneHelper } from "../models/import/dropzone-helper";
import { FormModel } from "../models/form";
import { PageModel } from "../models/page";
import { FormManager } from "../services/form-manager";

export default defineComponent({
    name: "FPage",
    props: {
        formManager: { type: Object as PropType<FormManager<FormModel>>, required: true },
        page: { type: Object as PropType<PageModel>, required: true },
    },
    methods: {
        validateDropzones(dropzone: IDropzone): void {
            DropzoneHelper.validateDropzones(dropzone, this.page);
        },
    },
    setup(props, { slots }) {
        const page = props.page;
        console.log("Rendering page:", page);
        return () =>
            h("div", { class: [ "page", "bg-white", "shadow-flat", "border", "border-dark", "p-4", "mb-3" ] },
                [
                    h("div", { class: [ "d-flex", "justify-content-end", "mb-2" ] },
                        h("button", { type: "button", class: [ "btn", "btn-light" ], onClick: undefined },
                            h("i", { class: [ "bi", "bi-x" ] })
                        )
                    ),
                    ...(slots.default ? [slots.default()] : []),
                    h("div", { class: [ "d-flex", "justify-content-end", "mt-2" ] },
                        h("button", { type: "button", class: [ "btn", "btn-light" ], onClick: () => props.formManager.addPage(props.page.name) },
                            h("i", { class: [ "bi", "bi-plus" ] }, "Add Page")
                        )
                    ),
                ]
            );
    },
});