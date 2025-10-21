import { defineComponent, h, PropType, VNodeArrayChildren } from "vue";
import { FormDefinition } from "../models/form-definition";

export default defineComponent({
    name: "FForm",
    props: {
        definition: { type: Object as PropType<FormDefinition>, required: true }
    },
    setup(props, context) {
        const children: VNodeArrayChildren = context.slots.default && context.slots.default() || [];

        return () => h("div", { id: "f-form", class: "container-fluid min-vh-100" }, [
            h("div", { class: ["d-flex", "flex-column", "align-items-center"] }, children)
        ]);
    }
});