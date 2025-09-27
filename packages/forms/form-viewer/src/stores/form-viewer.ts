import { defineStore } from "pinia";
import { IFormConfiguration, ifObjectEmpty } from "@forms/core";
import NotificationService from "../services/notification-service";

export const useFormViewerStore = defineStore("formViewer", {
    state: () => ({
        formConfiguration: {} as IFormConfiguration,
        notificationService: new NotificationService()
    }),
    actions: {
        initializeFormViewer(formConfiguration: IFormConfiguration) {
            ifObjectEmpty(formConfiguration, "formConfiguration", "Form configuration is required for initialization.");

            this.formConfiguration = formConfiguration;
        },
        unloadFormViewer() {
            this.formConfiguration = {} as IFormConfiguration;
        }
    },
    getters: {
        getFormConfiguration: (state) => state.formConfiguration,
        getNotificationService: (state) => state.notificationService
    }
});