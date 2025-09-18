
import { defineStore } from "pinia";
import { IFormConfiguration } from "@forms/core";
import { ifObjectEmpty } from "@forms/core";

export const useFormViewerStore = defineStore("formViewer", {
    state: () => ({
        formConfiguration: {} as IFormConfiguration
    }),
    actions: {
        initializeFormConfiguration(formConfiguration: IFormConfiguration) {
            ifObjectEmpty(formConfiguration, "formConfiguration", "Form configuration is required for initialization.");

            this.formConfiguration = formConfiguration;
        }
    },
    getters: {
        getFormConfiguration: (state) => state.formConfiguration
    }
});