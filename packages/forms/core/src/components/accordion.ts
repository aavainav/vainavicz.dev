import { defineComponent, h } from "vue";

export default defineComponent({
    name: "FAccordion",
    props: {
        id: { type: String, required: true },
        heading: { type: String, required: false },
        icon: { type: String, required: false }
    },
    render() {
        return h("div", { class: "accordion" }, [
            h("div", { class: "accordion-item border-0 border-top rounded-0" }, [
                h("h2", { id: this.$props.id, class: "accordion-header" }, [
                    h("button", {
                        class: "accordion-button collapsed",
                        type: "button",
                        "data-bs-toggle": "collapse",   
                        "data-bs-target": `#accordion-collapse-${this.$props.id}`,
                        "aria-expanded": "false",
                        "aria-controls": `accordion-collapse-${this.$props.id}`
                    }, [
                        this.icon ? h("i", { class: `bi bi-${this.icon} me-2` }) : null,
                        this.heading ? h("span", this.heading) : null
                    ])
                ]),
                h("div", {
                    id: `accordion-collapse-${this.$props.id}`,
                    class: "accordion-collapse collapse",
                    "aria-labelledby": `heading-${this.$props.id}`,
                    "data-bs-parent": ".accordion"
                }, [
                    h("div", { class: "accordion-body" }, this.$slots.default ? this.$slots.default() : undefined)   
                ])
            ])
        ]);
    }
});