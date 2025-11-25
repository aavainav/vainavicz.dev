import { defineComponent, h, PropType } from "vue";
import { formAddDeletePagesEventsEmitter } from "../events/form-add-delete-pages-events";
import { PageCollection } from "../models/page-collection";
import { ModalManager } from "../services/modal-manager";

export default defineComponent({
    name: "FPageCollection",
    props: {
        pageCollection: { type: Object as PropType<PageCollection>, required: true },
    },
    setup(props) {
        formAddDeletePagesEventsEmitter.on("add-page", ({ page }) => {
            props.pageCollection.add(page);
        });

        return { 
            onDeletePage: async (index: number) => {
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
                                props.pageCollection.remove(index);

                                return Promise.resolve({ result: true });
                            }
                        }
                    ]
                });
                
            }
        };
    },
    render() {
        return h("div", { class: ["page-collection"] },
            this.$props.pageCollection.pages.map((page, index) =>
                h("div", { class: ["page", "bg-white", "shadow-flat", "border", "border-dark", "p-4", "mb-3"] },
                    [
                        h("div", { class: ["d-flex", "justify-content-end", "mb-2"] },
                            h("button", { type: "button", class: ["btn", "btn-danger"], onClick: () => this.onDeletePage(index) },
                                h("i", { class: ["bi", "bi-x"] })
                            )
                        ),
                        this.$slots.default ? this.$slots.default(page) : null
                    ]
                )
            )
        );
    }
});