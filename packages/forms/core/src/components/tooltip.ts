import Tooltip from "bootstrap/js/dist/tooltip";
import { defineComponent, h, onBeforeUnmount, onMounted, PropType, ref } from "vue";

export type TooltipPlacement = "top" | "right" | "bottom" | "left";

export default defineComponent({
    name: "FTooltip",
    props: {
        placement: { type: String as PropType<TooltipPlacement>, default: "top" },
        title: { type: String }
    },
    setup: (props, context) => {
        const root = ref<HTMLElement | null>(null);
        let tooltip: Tooltip | undefined;

        onBeforeUnmount(() => {
            if (tooltip) {
                tooltip.dispose();
            }
        });

        onMounted(() => tooltip = new Tooltip(root.value!, { animation: false, container: "body", customClass: "pe-none" }));

        return () => h("div", {
            "data-bs-toggle": "tooltip",
            "data-bs-placement": props.placement,
            ref: root,
            title: props.title
        }, 
        context.slots);
    }
});