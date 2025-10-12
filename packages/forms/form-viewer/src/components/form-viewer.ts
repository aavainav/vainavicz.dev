import { defineComponent, h, reactive, ref } from "vue";
import { FDemoForm } from "@forms/demo-form";
import { FormViewerInitializer } from "../services/form-viewer-initializer";

export default defineComponent({
    name: "FFormViewer",
    setup: async () => {
        const isLoading = ref(true);

        const form = await FormViewerInitializer.initialize();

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