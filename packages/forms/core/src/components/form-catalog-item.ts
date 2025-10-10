import { defineComponent, PropType } from "vue";

export interface IFormCatalogItem {
    id: string;
    name: string;
}

export interface IFormCatalogItemProps {
    items: IFormCatalogItem;
}

export default defineComponent({
    name: "FFormCatalogItem",
    props: {
        item: { type: Object as PropType<IFormCatalogItem>, required: true }
    },
    setup(props) {
        // Setup logic for the form catalog item component
    }
});