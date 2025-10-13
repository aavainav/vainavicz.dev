import { defineComponent, h, reactive, ref } from "vue";
import { IFormCatalog } from "@forms/catalog";
import { FDemoForm } from "@forms/demo-form";
import { ServiceRegistry } from "@forms/services";
import { FormViewerInitializer } from "../services/form-viewer-initializer";

export default defineComponent({
    name: "FFormViewer",
    props: {
        id: { type: String, required: true }
    },
    setup: async (props) => {
        const serviceRegistry = ServiceRegistry.getInstance();
        const formCatalog = serviceRegistry.getService<IFormCatalog>("FormCatalog");

        const isLoading = ref(true);

        // Coming through the route, we will always just get the latest.
        const form = await FormViewerInitializer.initialize(await formCatalog.get(props.id));

        isLoading.value = false;
        return {
            isLoading,
            form
        }
    },
    render() {
        return h("div", { id: "f-form-viewer" }, [
            this.isLoading 
                ? h("div", "Loading...") 
                // TODO: Replace with dynamic form component
                : h(FDemoForm, {
                    form: reactive(this.form)
                })
        ]);
    }
});