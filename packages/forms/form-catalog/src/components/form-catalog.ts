import { defineComponent, h, PropType, VNodeArrayChildren } from "vue";
import { default as FFormCatalogItem } from "./form-catalog-item";
import { IFormCatalog } from "../services/form-catalog";

export default defineComponent({
    name: "FFormCatalog",
    components: { FFormCatalogItem },
    props: {
        catalog: { type: Object as PropType<IFormCatalog>, required: true }
    },
    async setup(props, context) {
        const children: VNodeArrayChildren = context.slots.default && context.slots.default() || [];
        const items = await props.catalog.getLatestVersions();

        children.push(...Array.from(items.values()).map(item => 
            h(FFormCatalogItem, { 
                item: item, 
                key: item.ctor.name, 
                class: "col-12 col-sm-6 col-md-4 mb-3 me-3" 
            })
        ));

        return { items, children };
    },
    render() {
        return h("div", { id: "f-form-catalog", class: "container mt-4" }, this.children);
    }
});