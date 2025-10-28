import { defineComponent, h, PropType } from "vue";
import { RouterLink } from "vue-router";
import { IFormCatalogItem } from "../services/form-catalog";

export interface IFormCatalogItemProps {
    items: IFormCatalogItem[];
}

export default defineComponent({
    name: "FFormCatalogItem",
    props: {
        item: { type: Object as PropType<IFormCatalogItem>, required: true }
    },
    setup(props) {
        return { item: props.item };
    },
    render() {
        return h("div", { class: "f-form-catalog-item card text-center rounded-0 shadow-flat border border-dark", style: "width: 18rem;" }, [
            h("div", { class: "card-body" }, [
                h("h5", { class: "card-title" }, this.item.name),
                h("p", { class: "card-subtitle" }, this.item.description || "No description provided."),
                h("p", { class: "card-text" }, `Version: ${this.item.version || "N/A"}`),
                h(RouterLink, { to: { name: "form-viewer", params: { id: this.item.name } } }, {
                    default: () => "View Form"
                })
            ])
        ]);
    }
});