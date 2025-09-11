
import { FormModel, serialize } from "@forms/core";
import { defineStore } from "pinia";

export const useFormViewerStore = defineStore("formViewer", {
    state: () => ({
        json: "",
    }),
    actions: {
        setJson(form: FormModel) {
            this.json = serialize(form);
        }
    },
    getters: {
        getJson: (state) => state.json
    }
});