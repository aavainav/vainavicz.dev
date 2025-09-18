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
            <li>
                <a class="dropdown-item" data-bs-target="#formDataDetails" data-bs-toggle="offcanvas" href="#formDataDetails" role="button" aria-controls="formDataDetails">
                  View Form JSON
                </a>
            </li>
            <li v-for="(action, index) in formOptionActions" :key="index">
                <a class="dropdown-item" :href="action.href" @click="action.formAction && action.formAction()">{{ action.label }}</a>
            </li>
        </ul>
    </div>
</template>

<script setup lang="ts">
// @name FormOptions
import { useFormViewerStore } from "../stores/form-viewer";

const formViewerStore = useFormViewerStore();
const formOptionActions = formViewerStore.getFormPackage.actions || [];
</script>

