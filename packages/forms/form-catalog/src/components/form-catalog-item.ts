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
        const { name, description, version } = props.item;
        return { name, description, version };
    },
    render() {
        return h("div", { class: "f-form-catalog-item card text-center shadow-sm border", style: "width: 18rem;" }, [
            h("div", { class: "card-body" }, [
                h("h5", { class: "card-title" }, this.name),
                h("p", { class: "card-subtitle" }, this.description || "No description provided."),
                h("p", { class: "card-text" }, `Version: ${this.version || "N/A"}`),
                h(RouterLink, { to: { name: "form-viewer", params: { id: this.name } } }, {
                    default: () => this.name
                })
            ])
        ]);
    }
});