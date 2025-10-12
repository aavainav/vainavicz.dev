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
        const { name } = props.item.model;
        return { name };
    },
    render() {
        return h("div", { class: "f-form-catalog-item" }, [
            h("h3", this.name),
            h("p", "No description provided."),
            h("p", "Version: N/A"),
            h(RouterLink, { to: { name: "form", params: { id: String(this.item.model) } }, class: "btn btn-primary" }, "View Form")
        ]);
    } 
});