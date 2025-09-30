import { defineStore } from "pinia";

export const useApplicationStore = defineStore("application", {
    state: () => ({
        isOnline: navigator.onLine
    }),
    actions: {
        // Define your application actions here
    },
    getters: {
        isOnline: (state) => state.isOnline
    },
});