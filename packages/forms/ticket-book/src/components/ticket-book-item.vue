<template>
    <li class="list-group-item">
        <div class="ticket-book-item">
            <small class="fw-bold me-2">Ticket Number: <span class="fw-normal">{{ props.ticketNumber.number }}</span></small>
            <small class="fw-bold">Expiration Date: <span class="fw-normal">{{ props.ticketNumber.expirationDate }}</span></small>
        </div>
    </li>
</template>

<script setup lang="ts">
// @name TicketBookItem
import { ITicketNumber } from "../models/ticket-book";

interface ITicketBookItemProps {
    ticketNumber: ITicketNumber;
}

const props = defineProps<ITicketBookItemProps>();
</script>