<template>
    <div id="ticket-book" class="card border-dark rounded-0 shadow-flat">
        <div class="card-header border-dark d-flex justify-content-between">
            Ticket Book
            <button type="button" class="btn-close" data-bs-dismiss="ticket-book" aria-label="Close"></button>
        </div>
        <div class="card-body overflow-auto">          
            <div class="card-text">
                <ticket-book-tabs />                          
            </div>
        </div>
        <div class="card-footer border-dark text-muted">
            <button                 
                class="btn btn-primary" 
                :disabled="!ticketBook.isBelowThreshold"
                @click="ticketBookService.refreshTicketBook()">
                    Refresh Ticket Book
            </button>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ServiceRegistry } from "@forms/services";
import { TicketBookService } from "../services/ticket-book-service";
import TicketBookTabs from "./ticket-book-tabs.vue";

const serviceRegistry = ServiceRegistry.get();
const ticketBookService = serviceRegistry.getService<TicketBookService>("ticket-book-service");
const ticketBook = ticketBookService.getTicketBook();
</script>

<style scoped>
#ticket-book {
    max-height: 300px;
}
</style>