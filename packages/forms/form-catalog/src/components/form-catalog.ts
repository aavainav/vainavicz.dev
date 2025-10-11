import { defineComponent, h } from "vue";
import { default as FFormCatalogItem } from "./form-catalog-item";

export default defineComponent({
    name: "FFormCatalog",
    components: { FFormCatalogItem },
    setup() {
        return { items: [] };
    },
    render() {
        return h("div", { id: "f-form-catalog" }, this.items.map((item, index) => 
            h(FFormCatalogItem, { class: "f-form-catalog-item", key: index, item })
        ));
    }
});