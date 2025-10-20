import { defineComponent, h } from "vue";

export default defineComponent({
    name: "FInputGroup",
    setup: (_, context) => () => h("div", { class: ["input-group"] }, context.slots)
});