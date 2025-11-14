<template>
    <div id="ncic-search-window">
        <ul class="nav nav-tabs">
            <li class="nav-item" v-for="type in Object.values(NcicSearchType)" :key="type">
                <button
                    class="nav-link rounded-0"
                    :class="{ 'active': activeNcicSearchType === type }"
                    aria-current="page"
                    @click.prevent="() => onTabChange(type)">
                        <i class="bi" :class="getTabIcon(type)"></i>
                </button>
            </li>
        </ul>
        <component :is="activeTabComponent" :type="activeNcicSearchType" :results="result" @update-results="setPersonSearchResults" />
        <ncic-search-result-item v-for="result in result?.results" :key="result.id" :item="result" />
    </div>  
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import { ServiceRegistry } from "@forms/service-registry";
import { INcicDataSearchResults, NcicSearchType } from "../models/ncic-data-search";
import { NcicService } from "../services/ncic-service";

import NcicSearchResultItem from "./ncic-search-result-item.vue";
import NcicSearchPersonTabContent from "./ncic-search-person-tab-content.vue";
import NcicSearchVehicleTabContent from "./ncic-search-vehicle-tab-content.vue";

const serviceRegistry = ServiceRegistry.get();
const ncicService = serviceRegistry.getService<NcicService>("ncic-service");

if (!ncicService) { throw new Error("NCIC Service not found in Service Registry");}

const activeNcicSearchType = ref<NcicSearchType>(NcicSearchType.person);

const result = ref<INcicDataSearchResults | undefined>(undefined);

const setPersonSearchResults = (results: INcicDataSearchResults) => {
    result.value = results;
};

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

async function onTabChange(type: NcicSearchType) {
    result.value = await ncicService.getLastResultsByType(type);
    activeNcicSearchType.value = type;
}
</script>