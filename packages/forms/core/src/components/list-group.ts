import { defineComponent, h } from "vue";

export default defineComponent({
    name: "FListGroup",
    props: {
        id: { type: String },
        borderless: { type: Boolean, default: false },
        flush: { type: Boolean, default: false }
    },
    setup: (props, context) => () => h("div", {
        id: props.id,
        class: ["list-group", { 
            "list-group-borderless": props.borderless,
            "list-group-flush": props.flush 
        }]
    }, 
    context.slots)
});