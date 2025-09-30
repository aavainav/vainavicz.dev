<template>
    <div id="ticket-book" class="card">
        <div class="card-body">
            <div class="card-title h5 mb-3">Ticket Book</div>
            <div class="card-text">
                <TicketBookItem 
                    v-for="(ticketNumber, index) in ticketBookStore.getTicketBook.ticketNumbers" 
                    :key="index" 
                    :ticket-number="ticketNumber"
                />
                <button class="btn btn-primary mt-3" @click="ticketBookStore.refreshTicketBook()">Refresh Ticket Book</button>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
// @name TicketBook
import { useTicketBookStore } from "../stores/ticket-book";
import TicketBookItem from "./ticket-book-item.vue";

const ticketBookStore = useTicketBookStore();
</script>