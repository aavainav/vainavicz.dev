import { computed, defineComponent, h, PropType, VNodeArrayChildren } from "vue";
import { FormModel } from "../models/form";
import FFormStackPanel from "./form-stackpanel";

export default defineComponent({
    name: "FForm",
    components: {
        FFormStackPanel
    },
    props: {
        model: { type: Object as PropType<FormModel>, required: true }
    },
    setup(props, context) {
        const children: VNodeArrayChildren = context.slots.default && context.slots.default() || [];

        const formType = props.model.type;
        const formTypeClass = computed(() => formType === "citation" ? "citation" : "crash");

        children.push(h(FFormStackPanel, { class: formTypeClass.value, direction: "vertical" }));

        return () => h("div", { id: "f-form", class: "container-fluid min-vh-100" }, [
            h("div", { class: ["d-flex", "flex-column", "align-items-center"] }, children)
        ]);
    }
});