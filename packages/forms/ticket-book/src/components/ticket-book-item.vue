<template>
    <div class="ticket-book-item">
        <h2>Ticket Book Item</h2>
        <p>Ticket Number: {{ props.ticketNumber.number }}</p>
        <p>Expiration Date: {{ props.ticketNumber.expirationDate }}</p>
    </div>
</template>

<script setup lang="ts">
// @name TicketBookItem
import { ITicketNumber } from "../models/ticket-book";

interface ITicketBookItemProps {
    ticketNumber: ITicketNumber;
}

const props = defineProps<ITicketBookItemProps>();
</script>