import { defineComponent, h } from "vue";

export default defineComponent({
    name: "FSection",
    setup(props, { slots }) {
        return () =>
            h(
                "div",
                { class: "f-section" },
                [slots.default ? slots.default() : undefined]
            );
    }
});