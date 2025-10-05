import { FAsyncLoader, IFormModel } from "@forms/core";
import { defineComponent, h, reactive} from "vue";

export default defineComponent({
    name: "FFormLoader",
    props: {
        formId: { type: String, required: true },
        baseUrl: { type: String, required: false, default: "" },
        apiKey: { type: String, required: false, default: "" },
        disableCache: { type: Boolean, default: false },
        inject: { type: Boolean, default: true }
    },
    emits: ["initialized"],
    setup: props => {
        const state = reactive({
            form: null as IFormModel | null,
            error: null as any
        });
    },
    render() {
        return h(FAsyncLoader, {
            op: async () => {
                const url = (this.baseUrl ? this.baseUrl.replace(/\/+$/,"") : "") + `/forms/${this.formId}`;
                try {
                    const response = await fetch(url, {
                        headers: this.apiKey ? { "x-api-key": this.apiKey } : undefined
                    });
                    if (!response.ok) {
                        throw new Error(`Failed to load form: ${response.status} ${response.statusText}`);
                    }
                    const data = await response.json();
                    return ({ form: data });
                } catch (error) {
                    return ({ error });
                }
            },
        }, { default: (data: any) => {
            if (data.error) {
                return h("div", { class: "f-form-error" }, `Error loading form: ${data.error.message}`);
            }
            return h("div", { class: "f-form" }, `Loaded form: ${data.form.title}`);
        }});
    }
});