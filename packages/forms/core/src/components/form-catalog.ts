import { defineComponent, h, PropType } from "vue";
import { default as FFormCatalogItem, IFormCatalogItem} from "./form-catalog-item";

export interface IFormCatalogProps {
    items: IFormCatalogItem[];
}

export default defineComponent({
    name: "FFormCatalog",
    components: { FFormCatalogItem },
    props: {
        items: { type: Array as PropType<IFormCatalogItem[]>, required: true }
    },
    setup(props) {
        // Setup logic for the form catalog component
    },
    render() {
        return h("div", { id: "f-form-catalog" }, this.items.map(item => 
            h(FFormCatalogItem, { class: "f-form-catalog-item", key: item.id, item }, [
                h("h3", item.id),
                h("p", item.name)
            ])
        ));
    }
});