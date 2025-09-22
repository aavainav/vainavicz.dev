<template>
    <div class="position-fixed bottom-0 end-0 m-4 dropup">
        <button
            class="btn bg-white shadow rounded-circle"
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
                    @click="action.formAction && props.formModel && action.formAction(props.formModel)">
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

interface IFormOptionsProps {
    formModel: FormModel | undefined;
}

const props = defineProps<IFormOptionsProps>();

const formStore = useFormStore();
const formViewerStore = useFormViewerStore();

const formOptionActions = formViewerStore.getFormConfiguration?.actions;
</script>

