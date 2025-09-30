<template>
    <TicketBook class="collapse" />
    <button
        id="day-night-mode-button"
        class="btn shadow rounded-circle"
        :class="{'btn-light': !formViewerStore.isInNightMode, 'btn-dark': formViewerStore.isInNightMode}"
        data-bs-toggle="collapse"
        data-bs-target="#ticket-book"
        type="button">
            <i class="bi bi-journals"></i>
    </button>
</template>

<script setup lang="ts">
// @name TicketBookButton
import { TicketBook } from "@forms/ticket-book";
import { useFormViewerStore } from '../stores/form-viewer';

const formViewerStore = useFormViewerStore();
</script>