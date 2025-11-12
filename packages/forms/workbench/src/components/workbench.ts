import { defineComponent, h } from "vue";
import { FFormCatalog, IFormCatalog } from "@forms/catalog";
import { ServiceRegistry } from "@forms/service-registry";
import { default as FLoadingIndicator } from "./loading-indicator";

export default defineComponent({
    name: "FWorkbench",
    components: { FFormCatalog, FLoadingIndicator },
    async setup() {
        let isLoading = true;
        
        const serviceRegistry = ServiceRegistry.get();
        // TODO: Provide a way to not hardcode the service name.
        const catalog = serviceRegistry.getService<IFormCatalog>("form-catalog");

        isLoading = false;

        return { isLoading, catalog };
    },
    render() {
        return this.isLoading 
            ? h(FLoadingIndicator) 
            : h(FFormCatalog, { catalog: this.catalog });
    }
});