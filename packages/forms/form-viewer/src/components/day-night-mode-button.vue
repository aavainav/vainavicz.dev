<template>
    <button
            class="btn bg-white shadow rounded-circle"
            @click="formViewerStore.toggleNightMode();"
            type="button">
            <i 
                class="bi"
                :class="{
                    'bi-moon-stars': !formViewerStore.isInNightMode,
                    'bi-sun': formViewerStore.isInNightMode
                }"></i>
        </button>
</template>

<script setup lang="ts">
// @name DayNightModeButton
import { useFormViewerStore } from '../stores/form-viewer';

const formViewerStore = useFormViewerStore();
</script>