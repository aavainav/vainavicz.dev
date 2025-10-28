<template>
    <div id="ticket-book-traffic-tab-content">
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
</template>

<script setup lang="ts">
// @name TicketBookTrafficTabContent
import { useTicketBookStore } from "../stores/ticket-book";
import TicketBookItem from "./ticket-book-item.vue";

const ticketBookStore = useTicketBookStore();
</script>