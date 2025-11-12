<template>
    <div id="ncic-search-tabs">
        <ul class="nav nav-tabs">
            <li class="nav-item">
                <button
                    class="nav-link rounded-0"
                    :class="{ 'active': activeNcicSearchType === NcicSearchType.person }"
                    aria-current="page"
                    @click.prevent="activeNcicSearchType = NcicSearchType.person">
                        <i class="bi" :class="getTabIcon"></i>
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

import NcicSearchPersonTabContent from "./ncic-search-person-tab-content.vue";
import NcicSearchVehicleTabContent from "./ncic-search-vehicle-tab-content.vue";

const serviceRegistry = ServiceRegistry.get();
const ncicService = serviceRegistry.getService<NcicService>("ncic-service");

const activeNcicSearchType = ref<NcicSearchType>(NcicSearchType.person);
const ncicData = computed(() => ncicService.getNcicDataByType(activeNcicSearchType.value));

const activeTabComponent = computed(() => {
    switch (activeNcicSearchType.value) {
        case NcicSearchType.person:
            return NcicSearchPersonTabContent;
        case NcicSearchType.vehicle:
            return NcicSearchVehicleTabContent;
        default:
            return null;
    }
});

const getTabIcon = (type: NcicSearchType): string | null => {
    switch (type) {
        case NcicSearchType.person:
            return "bi-person-vcard";
        case NcicSearchType.vehicle:
            return "bi-truck";
        default:
            // TODO: handle a default icon.
            console.warn("No active tab component found");
            return null;
    }
};
</script>