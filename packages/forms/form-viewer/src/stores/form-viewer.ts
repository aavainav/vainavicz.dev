import { defineStore } from "pinia";
import { IFormConfiguration, ifObjectEmpty } from "@forms/core";
import NotificationService from "../services/notification-service";

const toggleDataThemeAttribute = (isNightMode: boolean) => {
    document.documentElement.setAttribute("data-theme", isNightMode ? "night" : "day");
}

export const useFormViewerStore = defineStore("formViewer", {
    state: () => ({
        formConfiguration: {} as IFormConfiguration,
        notificationService: new NotificationService(),
        isNightMode: false
    }),
    actions: {
        initializeFormViewer(formConfiguration: IFormConfiguration) {
            ifObjectEmpty(formConfiguration, "formConfiguration", "Form configuration is required for initialization.");

            this.formConfiguration = formConfiguration;
        },
        initializeTheme() {
            toggleDataThemeAttribute(this.isNightMode);
        },
        toggleNightMode() {
            this.isNightMode = !this.isNightMode;
            toggleDataThemeAttribute(this.isNightMode);
        },
        unloadFormViewer() {
            this.formConfiguration = {} as IFormConfiguration;
        }
    },
    getters: {
        getFormConfiguration: (state) => state.formConfiguration,
        getNotificationService: (state) => state.notificationService,
        isInNightMode: (state) => state.isNightMode,
    }
});