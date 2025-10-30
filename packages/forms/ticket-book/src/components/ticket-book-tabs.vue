<template>
    <div id="ticket-book-tabs">
        <ul class="nav nav-tabs">
            <li class="nav-item" v-for="type in ticketBook.getTicketNumberTypes()" :key="type">
                <button
                    class="nav-link rounded-0"
                    :class="{ 'active': activeTab === type }"
                    aria-current="page"
                    @click.prevent="activeTab = type">
                        <i class="bi" :class="getTabIcon(type)"></i>
                </button>
            </li>
        </ul>
        <div class="mt-3">
            <ticket-book-tab-content :type="activeTab" />
        </div>
    </div>  
</template>

<script setup lang="ts">
import { ref } from "vue";
import { ServiceRegistry } from "@forms/services";
import { TicketNumberType } from "../models/ticket-book";
import { TicketBookService } from "../services/ticket-book-service";

import TicketBookTabContent from "./ticket-book-tab-content.vue";

const serviceRegistry = ServiceRegistry.get();
const ticketBookService = serviceRegistry.getService<TicketBookService>("ticket-book-service");
const ticketBook = ticketBookService.getTicketBook();

const activeTab = ref<TicketNumberType>(TicketNumberType.Traffic);

const getTabIcon = (type: TicketNumberType): string | null => {
    switch (type) {
        case TicketNumberType.Traffic:
            return "bi-car-front";
        case TicketNumberType.Warning:
            return "bi-exclamation-triangle";
        case TicketNumberType.Dui:
            return "bi-capsule-pill";
        default:
            console.warn("No active tab component found");
            return null;
    }
};
</script>
