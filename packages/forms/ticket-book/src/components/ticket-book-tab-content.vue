<template>
    <div class="ticket-book-tab-content">
        <ul v-if="ticketNumberSet.numbers.length > 0" class="list-group">
            <ticket-book-item 
                v-for="(ticketNumber, index) in ticketNumberSet.numbers" 
                :key="index" 
                :ticket-number="ticketNumber"
            />
        </ul>
        <p v-else>No tickets available.</p>
    </div>
</template>

<script setup lang="ts">
import { ServiceRegistry } from "@forms/services";
import { TicketNumberType } from "../models/ticket-book";
import { TicketBookService } from "../services/ticket-book-service";
import TicketBookItem from "./ticket-book-item.vue";

interface ITicketBookTabContentProps {
    type: TicketNumberType;
}

const props = defineProps<ITicketBookTabContentProps>();

const serviceRegistry = ServiceRegistry.get();
const ticketBookService = serviceRegistry.getService<TicketBookService>("ticket-book-service");
const ticketNumberSet = ticketBookService.getTicketBook().getTicketNumberSetByType(props.type);
</script>