import { defineComponent, h, PropType } from "vue";

export type IndicatorType = "solid";

export default defineComponent({
    props: { type: { type: String as PropType<IndicatorType>, default: "solid" } },
    setup: props => () => h("div", { class: [{ "loading-indicator-background-animation": props.type === "solid" }] })
});