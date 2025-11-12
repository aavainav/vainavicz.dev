<template>
    <div id="ncic-search-tabs">
        <ul class="nav nav-tabs">
            <li class="nav-item">
                <button
                    class="nav-link rounded-0"
                    :class="{ 'active': activeTab === NcicSearchType.Person }"
                    aria-current="page"
                    @click.prevent="activeTab = NcicSearchType.Person">
                        <i class="bi bi-person-vcard"></i>
                </button>
            </li>
            <li class="nav-item">
                <button 
                    class="nav-link rounded-0" 
                    :class="{ 'active': activeTab === NcicSearchType.Vehicle }"
                    aria-current="page"
                    @click.prevent="activeTab = NcicSearchType.Vehicle">
                        <i class="bi bi-truck"></i>
                </button>
            </li>
        </ul>
        <div class="mt-3"><component :is="activeTabComponent" /></div>
    </div>  
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import { ServiceRegistry } from "@forms/services";
import { NcicSearchType } from "../models/ncic-data-search";
import { NcicService } from "../services/ncic-service";

import NcicSearchPersonForm from "./ncic-search-person-form.vue";
import NcicSearchVehicleForm from "./ncic-search-vehicle-form.vue";

const activeTab = ref<NcicSearchType>(NcicSearchType.Person);

const activeTabComponent = computed(() => {
    switch (activeTab.value) {
        case NcicSearchType.Person:
            return NcicSearchPersonForm;
        case NcicSearchType.Vehicle:
            return NcicSearchVehicleForm;
        default:
            return null;
    }
});

const serviceRegistry = ServiceRegistry.get();
const ncicService = serviceRegistry.getService<NcicService>("ncic-service");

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