import { defineComponent, h, ref } from "vue";
import { IFormCatalog } from "@forms/catalog";
import { FForm, FormModel } from "@forms/core";
import { ServiceRegistry } from "@forms/services";
import { FormViewerInitializer } from "../services/form-viewer-initializer";

export default defineComponent({
    name: "FFormViewer",
    props: {
        id: { type: String, required: true }
    },
    setup: async (props) => {
        const isLoading = ref(true);

        const serviceRegistry = ServiceRegistry.create();
        const formCatalog = serviceRegistry.getService<IFormCatalog>("form-catalog");

        // Coming through the route, we will always just get the latest.
        const { model: form, component } = await FormViewerInitializer.initialize(await formCatalog.get(props.id));

        isLoading.value = false;
        return {
            isLoading,
            form,
            component
        }
    },
    render() {
        return h("div", { id: "f-form-viewer" }, [
            this.isLoading
                ? h("div", "Loading...")
                : h(FForm, { model: this.form }, [
                    h(this.component, {
                        is: this.component,
                        modelValue: this.form,
                        "onUpdate:modelValue": (value: FormModel) => this.form = value
                    })
                ])
        ]);
    }
});