<template>
    <div id="form-options" class="position-fixed bottom-0 end-0 m-4 dropup">
        <ticket-book-button />
        <day-night-mode-button class="ms-2" />
        <button
            id="form-options-dropdown-button"
            class="btn btn-light ms-2"
            type="button"
            data-bs-toggle="dropdown"
            aria-expanded="false">
            <i class="bi bi-plus"></i>
        </button>
        <!-- TODO: Make options dynamic -->
        <ul class="dropdown-menu border-dark rounded-0">
            <li><a class="dropdown-item" role="button" @click="() => violationLookupModalService.showLookupModal()">Add Violation</a></li>
            <li><a class="dropdown-item" role="button" @click="props.formFactory.addPage(props.form)">Add Page</a></li>
<!--             <li v-for="(action, index) in formOptionActions" :key="index">
                <a
                    class="dropdown-item"
                    role="button"
                    @click="handleAction(action.formAction, props.formModel)">
                    {{ action.label }}
                </a>
            </li>
-->     </ul>
    </div>
</template>

<script setup lang="ts">
import { FormModel, FormFactory } from "@forms/core";
import { ServiceRegistry } from "@forms/service-registry";
import { ViolationLookupModalService } from "@forms/violation-lookup";

import DayNightModeButton from "./day-night-mode-button.vue";
import TicketBookButton from "./ticket-book-button.vue";

interface IFormOptionsProps {
    form: FormModel;
    formFactory: FormFactory<FormModel>;
}

const props = defineProps<IFormOptionsProps>();
const serviceRegistry = ServiceRegistry.get();
const violationLookupModalService = serviceRegistry.getService<ViolationLookupModalService>('violation-lookup-modal-service');
</script>

