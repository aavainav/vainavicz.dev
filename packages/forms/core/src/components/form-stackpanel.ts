import { defineComponent, h, PropType } from "vue";

export type StackPanelDirection = "vertical" | "horizontal";

export default defineComponent({
    name: "FFormStackPanel",
    props: {
        // Props for the stack panel can be defined here
        direction: { type: String as PropType<StackPanelDirection>, default: "vertical" }
    },
    render() {
        return h("div", {
            class: ["d-flex", this.direction === "horizontal" ? "flex-row" : "flex-column"]
        },
        this.$slots.default && this.$slots.default());
    }
});