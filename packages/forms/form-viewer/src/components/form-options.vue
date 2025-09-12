<template>
    <div class="position-fixed bottom-0 end-0 m-4 dropup">
        <button
            class="btn bg-white shadow rounded-circle me-2"
            type="button"
            data-bs-toggle="offcanvas" data-bs-target="#formAiAssist" aria-controls="formAiAssist">
            <i class="bi bi-robot"></i>
        </button>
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
                <a class="dropdown-item" :href="action.href" @click="action.onClick && action.onClick()">{{ action.label }}</a>
            </li>
        </ul>
    </div>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import { Dropdown } from "bootstrap";
import { IFormOptionAction } from "../models/form-options";

interface IFormOptionProps {
    formOptionActions: Array<IFormOptionAction>;
}

defineProps<IFormOptionProps>();

onMounted(() => {
    const dropdownTriggerList = Array.from(document.querySelectorAll('[data-bs-toggle="dropdown"]'));
    dropdownTriggerList.forEach((el) => {
        new Dropdown(el, { placement: 'top-end' });
    });
});
</script>