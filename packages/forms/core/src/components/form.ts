import { defineComponent, h, PropType, VNodeArrayChildren } from "vue";
import { FormModel } from "../models/form";

export default defineComponent({
    name: "FForm",
    props: {
        model: { type: Object as PropType<FormModel> | undefined, required: true }
    },
    setup(props, context) {
        const children: VNodeArrayChildren = context.slots.default && context.slots.default() || [];

        return () => h("div", { id: "f-form", class: "container-fluid min-vh-100" }, [
            h("div", { class: ["d-flex", "flex-column", "align-items-center"] }, children)
        ]);
    }
});