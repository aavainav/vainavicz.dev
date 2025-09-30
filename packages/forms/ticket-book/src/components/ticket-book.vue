<template>
    <div id="ticket-book" class="card">
        <div class="card-header">Ticket Book</div>
        <div class="card-body overflow-auto">          
            <div class="card-text">
                <span>Next available ticket: {{ ticketBookStore.getNextAvailableTicketNumber?.formattedNumber }}</span>
                <ul v-if="ticketBookStore.getTicketCount > 0" class="list-group">
                    <TicketBookItem 
                        v-for="(ticketNumber, index) in ticketBookStore.getTicketBook.ticketNumbers" 
                        :key="index" 
                        :ticket-number="ticketNumber"
                    />
                </ul>
                <p v-else>No tickets available.</p>              
            </div>
        </div>
        <div v-if="ticketBookStore.getIsBelowThreshold" class="card-footer text-muted">
            <button                 
                class="btn btn-primary mt-3" 
                @click="ticketBookStore.refreshTicketBook()">
                    Refresh Ticket Book
            </button>
        </div>
    </div>
</template>

<script setup lang="ts">
// @name TicketBook
import { useTicketBookStore } from "../stores/ticket-book";
import TicketBookItem from "./ticket-book-item.vue";

const ticketBookStore = useTicketBookStore();
</script>

<style scoped>
#ticket-book {
    max-height: 300px;
}
</style>