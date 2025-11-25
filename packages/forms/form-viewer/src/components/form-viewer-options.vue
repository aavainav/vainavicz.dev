<template>
    <div id="form-options" class="position-fixed bottom-0 end-0 m-4">
        <ticket-book-button />
        <day-night-mode-button class="ms-2" />
        <add-new-page-button :form="props.form" :formFactory="props.formFactory" />
    </div>
</template>

<script setup lang="ts">
import { FormModel, FormFactory } from "@forms/core";

import AddNewPageButton from "./add-new-page-button";
import DayNightModeButton from "./day-night-mode-button.vue";
import TicketBookButton from "./ticket-book-button.vue";

interface IFormOptionsProps {
    form: FormModel;
    formFactory: FormFactory<FormModel>;
}

const props = defineProps<IFormOptionsProps>();
</script>

