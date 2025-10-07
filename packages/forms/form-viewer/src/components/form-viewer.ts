import { defineComponent, h, ref } from "vue";
import FDemoForm from "@forms/demo-form"
import { FormViewerInitializer } from "./form-viewer-initializer";

export default defineComponent({
    name: "FFormViewer", 
    setup: () => {
        const isLoaded = ref(false);
        const isLoading = ref(true);

        FormViewerInitializer.initialize()
            .then(() => {
                isLoaded.value = true;
                isLoading.value = false;
        });

        return {
            isLoaded,
            isLoading
        }
    },
    render() {
        return h("div", { id: "f-form-viewer" }, [
            this.isLoading ? h("div", "Loading...") : null,
            h("component", { is: FDemoForm }, "Form Viewer Component")
        ]);
    }
});