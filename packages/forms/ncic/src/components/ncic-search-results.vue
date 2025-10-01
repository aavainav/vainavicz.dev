<template>
    <div id="ncic-search-results">
        <div v-if="ncicStore.isLoading">Loading...</div>
        <div v-else-if="ncicStore.activeTab === NcicSearchType.Person && ncicStore.getPersonResults.length" id="ncic-search-results-accordion" class="accordion">
            <NcicSearchResultItem v-for="(item, index) in ncicStore.getPersonResults" :key="index" :ncicDataItem="item">
                <template #ncic-item-header>
                    <NcicSearchResultPersonItemHeader :personData="item.data as IPersonData" />
                </template>
                <template #ncic-item-content>
                    <NcicSearchResultPersonItemContent :personData="item.data as IPersonData" />
                </template>
            </NcicSearchResultItem>
        </div>
        <div v-else-if="ncicStore.activeTab === NcicSearchType.Vehicle && ncicStore.getVehicleResults.length" id="ncic-search-results-accordion" class="accordion">
            <NcicSearchResultItem v-for="(item, index) in ncicStore.getVehicleResults" :key="index" :ncicDataItem="item">
                <template #ncic-item-header>
                    <NcicSearchResultVehicleItemHeader :vehicleData="item.data as IVehicleData" />
                </template>
                <template #ncic-item-content>
                    <NcicSearchResultVehicleItemContent :vehicleData="item.data as IVehicleData" />
                </template>
            </NcicSearchResultItem>
        </div>
        <div v-else>No results found.</div>
    </div>
</template>

<script setup lang="ts">
// @name NcicSearchResults
import { NcicSearchType } from "../models/ncic-data-search";
import { IPersonData } from '../models/data/person-data';
import { IVehicleData } from '../models/data/vehicle-data';
import { useNcicStore } from "../stores/ncic";
import NcicSearchResultItem from "./ncic-search-result-item.vue";
import NcicSearchResultPersonItemHeader from "./ncic-search-result-person-item-header.vue";
import NcicSearchResultPersonItemContent from "./ncic-search-result-person-item-content.vue";
import NcicSearchResultVehicleItemHeader from "./ncic-search-result-vehicle-item-header.vue";
import NcicSearchResultVehicleItemContent from "./ncic-search-result-vehicle-item-content.vue";

const ncicStore = useNcicStore();
</script>
