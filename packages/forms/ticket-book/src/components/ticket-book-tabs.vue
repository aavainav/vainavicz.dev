<template>
    <div id="ticket-book-tabs">
        <ul class="nav nav-tabs">
            <li class="nav-item">
                <button
                    class="nav-link"
                    :class="{ 'active': ticketBookStore.getActiveTab === TicketBookType.Traffic }"
                    aria-current="page"
                    @click.prevent="ticketBookStore.setActiveTab(TicketBookType.Traffic)">
                        <i class="bi bi-car-front"></i>
                </button>
            </li>
            <li class="nav-item">
                <button 
                    class="nav-link" 
                    :class="{ 'active': ticketBookStore.getActiveTab === TicketBookType.Warning }"
                    aria-current="page"
                    @click.prevent="ticketBookStore.setActiveTab(TicketBookType.Warning)">
                        <i class="bi bi-exclamation-triangle"></i>
                </button>
            </li>
            <li class="nav-item">
                <button 
                    class="nav-link" 
                    :class="{ 'active': ticketBookStore.getActiveTab === TicketBookType.Dui }"
                    aria-current="page"
                    @click.prevent="ticketBookStore.setActiveTab(TicketBookType.Dui)">
                        <i class="bi bi-capsule-pill"></i>
                </button>
            </li>
        </ul>
        <div class="mt-3"><component :is="activeTabComponent" /></div>
    </div>  
</template>

<script setup lang="ts">
// @name NcicSearchTabs
import { computed } from "vue";
import { TicketBookType } from "../models/ticket-book";

import TicketBookTrafficTabContent from "./ticket-book-traffic-tab-content.vue";
import TicketBookWarningTabContent from "./ticket-book-warning-tab-content.vue";
import TicketBookDuiTabContent from "./ticket-book-dui-tab-content.vue";

import { useTicketBookStore } from "../stores/ticket-book";

const ticketBookStore = useTicketBookStore();

const activeTabComponent = computed(() => {
    switch (ticketBookStore.getActiveTab) {
        case TicketBookType.Traffic:
            return TicketBookTrafficTabContent;
        case TicketBookType.Warning:
            return TicketBookWarningTabContent;
        case TicketBookType.Dui:
            return TicketBookDuiTabContent;
        default:
            console.warn("No active tab component found");
            return null;
    }
});
</script>
