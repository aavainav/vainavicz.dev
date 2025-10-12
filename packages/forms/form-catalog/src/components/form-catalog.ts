import { defineComponent, h, PropType } from "vue";
import { default as FFormCatalogItem } from "./form-catalog-item";
import { IFormCatalog } from "../services/form-catalog";

export default defineComponent({
    name: "FFormCatalog",
    components: { FFormCatalogItem },
    props: {
        catalog: { type: Object as PropType<IFormCatalog>, required: true }
    },
    async setup(props) {
        const items = await props.catalog.getLatestVersions();
        return { items: items };
    },
    render() {
        return h("div", { id: "f-form-catalog" }, Array.from(this.items.values()).map(item => {
            return h(FFormCatalogItem, { item: item });
        }));
    }
});