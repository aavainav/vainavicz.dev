import { defineComponent, h, PropType } from "vue";
import { PageCollection } from "../models/page-collection";
import { ModalManager } from "../services/modal-manager";

export default defineComponent({
    name: "FPageCollection",
    emits: ["add-page", "delete-page"],
    props: {
        pageCollection: { type: Object as PropType<PageCollection>, required: true },
    },
    setup(props, { emit }) {
        const onDeletePage = async (index: number, name: string) => {
            await ModalManager.showModal({
                title: "Delete Page?",
                size: "lg",
                content: "Are you sure you want to delete this page? This action cannot be undone.",
                actions: [
                    {
                        title: "Cancel",
                        invoke: () => Promise.resolve({ result: true })
                    },
                    {
                        title: "Ok",
                        primary: true,
                        invoke: async () => {
                            emit("delete-page", index, name);
                            props.pageCollection.pages.splice(index, 1);

                            return Promise.resolve({ result: true });
                        }
                    }
                ]
            });
            
        };

        return { onDeletePage };
    },
    render() {
        return h("div", { class: ["page-collection"] },
            this.$props.pageCollection.pages.map((page, index) =>
                h("div", { class: ["page", "bg-white", "shadow-flat", "border", "border-dark", "p-4", "mb-3"] },
                    [
                        h("div", { class: ["d-flex", "justify-content-end", "mb-2"] },
                            h("button", { type: "button", class: ["btn", "btn-danger"], onClick: () => this.onDeletePage(index, page.name) },
                                h("i", { class: ["bi", "bi-x"] })
                            )
                        ),
                        this.$slots.default ? this.$slots.default({ page }) : null,
                        h("div", { class: ["d-flex", "justify-content-end", "mt-2"] },
                            h("button", { type: "button", class: ["btn", "btn-light"], onClick: () => this.$emit("add-page", page.name) },
                                h("i", { class: ["bi", "bi-plus"] }, "Add Page")
                            )
                        ),
                    ]
                )
            )
        );
    }
});