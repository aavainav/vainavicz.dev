import { defineComponent, h, computed, PropType } from "vue";
import { IPage } from "../models/page";

export type FormType = "crash" | "citation" | "none";

export default defineComponent({
    name: "FPage",
    props: {
        page: { type: Object as () => IPage },
        formType: { type: String as PropType<FormType>, default: "crash", required: true }
    },
    setup(props, { slots }) {


        const formTypeClass = computed(() => props.formType === "citation" ? "citation" : "crash");

        const removePage = () => {
            if (props.page?.id) {
                // Emit an event to the parent component to remove the page
            }
        };

        // Render function using hyperscript
        return () =>
            h("div", { class: [ "page", "bg-white", "shadow-sm", "border", "p-4", "mb-3", formTypeClass.value ] },
                [h("div", { class: [ "d-flex", "justify-content-end", ] },
                    [h("button", { type: "button", class: "btn-close", "aria-label": "Close", onClick: removePage } )]),
                    slots.default ? slots.default() : undefined,
                ]
            );
    },
});