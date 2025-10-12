import { defineComponent, h } from "vue";
import { FormCatalogInitializer, FFormCatalog } from "@forms/catalog";
import { default as FLoadingIndicator } from "./loading-indicator";

export default defineComponent({
    name: "FWorkbench",
    components: { FFormCatalog, FLoadingIndicator },
    async setup() {
        let isLoading = true;
        const formCatalog = await FormCatalogInitializer.initialize();
        isLoading = false;

        return { isLoading, formCatalog };
    },
    render() {
        return this.isLoading 
            ? h(FLoadingIndicator) 
            : h(FFormCatalog, { catalog: this.formCatalog });
    }
});