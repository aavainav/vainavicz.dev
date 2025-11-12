<template>
    <div id="ticket-book-tabs">
        <ul class="nav nav-tabs">
            <li class="nav-item" v-for="type in ticketBook.getTicketNumberTypes()" :key="type">
                <button
                    class="nav-link rounded-0"
                    :class="{ 'active': activeTicketNumberType === type }"
                    aria-current="page"
                    @click.prevent="activeTicketNumberType = type">
                        <i class="bi" :class="getTabIcon(type)"></i>
                </button>
            </li>
        </ul>
        <div class="mt-3">
            <ticket-book-tab-content :type="activeTicketNumberType" :ticketNumberSet="ticketNumberSet" />
        </div>
    </div>  
</template> 

<script setup lang="ts">
import { computed, ref } from "vue";
import { ServiceRegistry } from "@forms/service-registry";
import { TicketNumberType } from "../models/ticket-book";
import { TicketBookService } from "../services/ticket-book-service";

import TicketBookTabContent from "./ticket-book-tab-content.vue";

const serviceRegistry = ServiceRegistry.get();
const ticketBookService = serviceRegistry.getService<TicketBookService>("ticket-book-service");
const ticketBook = ticketBookService.getTicketBook();

// TODO: What if an agency doesn't use traffic numbers? This currently sets the default to traffic.
const activeTicketNumberType = ref<TicketNumberType>(TicketNumberType.traffic);
const ticketNumberSet = computed(() => ticketBook.getTicketNumberSetByType(activeTicketNumberType.value));

const getTabIcon = (type: TicketNumberType): string | null => {
    switch (type) {
        case TicketNumberType.traffic:
            return "bi-car-front";
        case TicketNumberType.warning:
            return "bi-exclamation-triangle";
        case TicketNumberType.dui:
            return "bi-capsule-pill";
        default:
            // TODO: handle a default icon.
            console.warn("No active tab component found");
            return null;
    }
};
</script>
