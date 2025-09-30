<template>
    <div id="ticket-book" class="card">
        <div class="card-header">Ticket Book</div>
        <div class="card-body overflow-auto">          
            <div class="card-text">
                <TicketBookTabs />                          
            </div>
        </div>
        <div class="card-footer text-muted">
            <button                 
                class="btn btn-primary" 
                :disabled="!ticketBookStore.getIsBelowThreshold"
                @click="ticketBookStore.refreshTicketBook()">
                    Refresh Ticket Book
            </button>
        </div>
    </div>
</template>

<script setup lang="ts">
// @name TicketBook
import { useTicketBookStore } from "../stores/ticket-book";
import TicketBookTabs from "./ticket-book-tabs.vue";

const ticketBookStore = useTicketBookStore();
</script>

<style scoped>
#ticket-book {
    max-height: 300px;
}
</style>