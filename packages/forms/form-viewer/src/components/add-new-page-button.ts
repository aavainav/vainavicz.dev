import { formAddDeletePagesEventsEmitter, FormFactory, FormModel } from "@forms/core";
import { defineComponent, h, PropType } from "vue";

export default defineComponent({
    name: "FAddNewPageButton",
    props: {
        form: { type: Object as PropType<FormModel>, required: true },
        formFactory: { type: Object as PropType<FormFactory<FormModel>>, required: true },
    },
    setup(props) {
        const pageTypeKeys = Array.from(props.formFactory.getPageTypes().keys());

        return { 
            pageTypeKeys,
            onAddPage: (name: string) => {
                const newPage = props.formFactory.addPage(name, props.form);
                formAddDeletePagesEventsEmitter.emit("add-page", { page: newPage });
            }
        };
    },
    render() {
    return h("div", { id: "add-new-page-button", class: ["dropup"] }, [
            h(
                "button",
                {
                    type: "button",
                    class: ["btn", "btn-light"],
                    "data-bs-toggle": "dropdown",
                    "aria-expanded": "false",
                },
                [h("i", { class: ["bi", "bi-plus"] }, "Add Page")]
            ),
            h("ul", { class: ["dropdown-menu", "border-dark", "rounded-0"] }, [
                this.pageTypeKeys.map((key) => 
                    h(
                        "li",
                        null,
                        h(
                            "a",
                            {
                                class: ["dropdown-item"],
                                role: "button",
                                onClick: () => this.onAddPage(key),
                            },
                            `Add ${key} Page`
                        )
                    ),
                )         
            ]),
        ]);
    }
});