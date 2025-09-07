
import { defineStore } from "pinia";

export const useFormViewerStore = defineStore("formViewer", {
    state: () => ({
        toggleDetails: false,
    }),
    actions: {
        setToggleDetails(value: boolean) {
            this.toggleDetails = value;
        }
    },
    getters: {
        isDetailsToggled: (state) => state.toggleDetails,
    }
});