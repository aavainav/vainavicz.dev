<template>
    <div id="ncic-search-window">
        <ul class="nav nav-tabs">
            <li class="nav-item" v-for="type in Object.values(NcicSearchType)" :key="type">
                <button
                    class="nav-link rounded-0"
                    :class="{ 'active': activeNcicSearchType === type }"
                    aria-current="page"
                    @click.prevent="() => onTabChange(type)">
                        <i class="bi" :class="`bi-${getIcon(type)}`"></i>
                </button>
            </li>
        </ul>
        <component :is="activeTabComponent" :type="activeNcicSearchType" :results="result" @update-results="setSearchResults" @set-is-loading="setIsLoading" />
        <f-loading-indicator v-if="isLoading" class="ncic-loading my-3" />
        <ncic-search-result-item v-for="result in result?.results" :key="result.id" :item="result" />
    </div>  
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import { FLoadingIndicator } from "@forms/core";
import { ServiceRegistry } from "@forms/service-registry";
import { INcicDataSearchResults, NcicSearchType } from "../models/ncic-data-search";
import { NcicService } from "../services/ncic-service";
import { getIcon } from "../utilities/get-icon";

import NcicSearchResultItem from "./ncic-search-result-item.vue";
import NcicSearchPersonTabContent from "./ncic-search-person-tab-content.vue";
import NcicSearchVehicleTabContent from "./ncic-search-vehicle-tab-content.vue";

const serviceRegistry = ServiceRegistry.get();
const ncicService = serviceRegistry.getService<NcicService>("ncic-service");

if (!ncicService) { throw new Error("NCIC Service not found in Service Registry");}

const activeNcicSearchType = ref<NcicSearchType>(NcicSearchType.person);

const isLoading = ref(false);
const result = ref<INcicDataSearchResults | undefined>(undefined);

const setIsLoading = (loading: boolean) => {
    isLoading.value = loading;
};

const setSearchResults = (results: INcicDataSearchResults) => {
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

async function onTabChange(type: NcicSearchType) {
    result.value = await ncicService.getLastResultsByType(type);
    activeNcicSearchType.value = type;
}
</script>