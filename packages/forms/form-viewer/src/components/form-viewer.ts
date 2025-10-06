import { defineComponent, h, ref } from "vue";
import { FormViewerInitializer } from "./form-viewer-initializer";

export default defineComponent({
    name: "FFormViewer",
    setup: () => {
        const isLoaded = ref(false);
        const isLoading = ref(false);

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
        return h("div", { id: "f-form-viewer" }, "Form Viewer Component");
    }
});