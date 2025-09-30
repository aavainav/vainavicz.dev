<template>
    <button
        id="day-night-mode-button"
        class="btn shadow rounded-circle"
        :class="{'btn-light': !formViewerStore.isInNightMode, 'btn-dark': formViewerStore.isInNightMode}"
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