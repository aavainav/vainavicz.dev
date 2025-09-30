<template>
    <div id="form-options" class="position-fixed bottom-0 end-0 m-4 dropup">
        <TicketBookButton />
        <DayNightModeButton class="ms-2" />
        <button
            id="form-options-dropdown-button"
            class="btn shadow rounded-circle ms-2"
            :class="{'btn-light': !formViewerStore.isInNightMode, 'btn-dark': formViewerStore.isInNightMode}"
            type="button"
            data-bs-toggle="dropdown"
            aria-expanded="false">
            <i class="bi bi-plus"></i>
        </button>
        <!-- TODO: Make options dynamic -->
        <!-- TODO: This dropdown seems to not work with the tooltip functionality added. -->
        <ul class="dropdown-menu">
            <li><a class="dropdown-item" role="button" @click="() => formStore.getJson">Log JSON</a></li>
            <li><a class="dropdown-item" role="button" @click="formStore.validate()">Validate</a></li>
            <li v-for="(action, index) in formOptionActions" :key="index">
                <a
                    class="dropdown-item"
                    role="button"
                    @click="handleAction(action.formAction, props.formModel)">
                    {{ action.label }}
                </a>
            </li>
        </ul> 
    </div>
</template>

<script setup lang="ts">
// @name FormOptions
import { FormModel, useFormStore } from "@forms/core";
import { useFormViewerStore } from "../stores/form-viewer";
import { NotificationType } from "../services/notification-service";

import DayNightModeButton from "./day-night-mode-button.vue";
import TicketBookButton from "./ticket-book-button.vue";

interface IFormOptionsProps {
    formModel: FormModel | undefined;
}

const props = defineProps<IFormOptionsProps>();

const formStore = useFormStore();
const formViewerStore = useFormViewerStore();

const formOptionActions = formViewerStore.getFormConfiguration?.actions;

function handleAction(formAction: ((formModel: FormModel) => void) | undefined, formModel: FormModel | undefined) {
    if (!formAction || !formModel) return;
    try {
        formAction(formModel);
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : "Unknown error. Please try again.";
        formViewerStore.getNotificationService?.notify(errorMessage, NotificationType.Error);
    }
}
</script>

