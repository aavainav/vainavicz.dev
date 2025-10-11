import { defineComponent, h } from "vue";
import { default as FFormCatalogItem } from "./form-catalog-item";
import { FormCatalog } from "../services/form-catalog";

export default defineComponent({
    name: "FFormCatalog",
    components: { FFormCatalogItem },
    setup() {
        const formCatalog = new FormCatalog();
        return { items: formCatalog.getFormCatalogItemDetails() };
    },
    render() {
        return h("div", { id: "f-form-catalog" }, this.items.map((item, index) => 
            h(FFormCatalogItem, { class: "f-form-catalog-item", key: index, item })
        ));
    }
});