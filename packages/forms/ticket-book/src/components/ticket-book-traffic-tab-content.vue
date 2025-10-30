<template>
    <div id="ticket-book-traffic-tab-content">
        <!-- <span>Next available ticket: {{ ticketBookStore.getNextAvailableTicketNumber?.formattedNumber }}</span> -->
        <ul v-if="ticketBook.ticketNumbers.length > 0" class="list-group">
            <TicketBookItem 
                v-for="(ticketNumber, index) in ticketBook.ticketNumbers" 
                :key="index" 
                :ticket-number="ticketNumber"
            />
        </ul>
        <p v-else>No tickets available.</p>
    </div>
</template>

<script setup lang="ts">
import { ServiceRegistry } from "@forms/services";
import { TicketBookService } from "../services/ticket-book-service";
import TicketBookItem from "./ticket-book-item.vue";

const serviceRegistry = ServiceRegistry.get();
const ticketBookService = serviceRegistry.getService<TicketBookService>("ticket-book-service");
const ticketBook = ticketBookService.getTicketBook();
</script>