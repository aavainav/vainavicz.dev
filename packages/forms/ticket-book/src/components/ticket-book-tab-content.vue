<template>
    <div class="ticket-book-tab-content">
        <ul v-if="props.ticketNumberSet.numbers.length > 0" class="list-group">
            <ticket-book-item 
                v-for="(ticketNumber, index) in props.ticketNumberSet.numbers" 
                :key="index" 
                :ticket-number="ticketNumber"
            />
        </ul>
        <p v-else>No tickets available.</p>
    </div>
</template>

<script setup lang="ts">
import { ITicketNumberSet, TicketNumberType } from "../models/ticket-book";
import TicketBookItem from "./ticket-book-item.vue";

interface ITicketBookTabContentProps {
    type: TicketNumberType;
    ticketNumberSet: ITicketNumberSet
}

const props = defineProps<ITicketBookTabContentProps>();
</script>