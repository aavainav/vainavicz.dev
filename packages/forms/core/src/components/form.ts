import { defineComponent, h, VNodeArrayChildren } from "vue";

export default defineComponent({
    name: "FForm",
    props: {
        formType: { type: String, required: false }
    },
    setup(props, context) {
        const children: VNodeArrayChildren = context.slots.default && context.slots.default() || [];

        return () => h("div", { id: "f-form", class: "container-fluid min-vh-100" }, [
            h("div", { class: ["d-flex", "flex-column", "align-items-center"] }, children)
        ]);
    }
});