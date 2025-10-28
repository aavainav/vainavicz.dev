import { defineComponent, h, PropType } from "vue";
import { PageModel } from "../models/page";

export default defineComponent({
    name: "FPage",
    props: {
        page: { type: Object as PropType<PageModel> }
    },
    setup(props, { slots }) {
        return () =>
            h("div", { class: [ "page", "bg-white", "shadow-flat", "border", "border-dark", "p-4", "mb-3" ] },
                [h("div", { class: [ "d-flex", "justify-content-end", ] },
                    [h("button", { type: "button", class: "btn-close", "aria-label": "Close", onClick: undefined } )]),
                    slots.default ? slots.default() : undefined,
                ]
            );
    },
});