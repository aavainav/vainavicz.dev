<template>
    <div id="ncic-search-results">
        <div v-if="isLoading">Loading...</div>

        <ncic-search-result-item v-for="(item, index) in personResults" :key="index" :ncicDataItem="item">
            <template #ncic-item-header>
                <ncic-search-result-person-item-header :personData="item.data" />
            </template>
            <template #ncic-item-content>
                <ncic-search-result-person-item-content :personData="item.data" />
            </template>
        </ncic-search-result-item>

        <!--<div v-else-if="ncicStore.activeTab === NcicSearchType.Person && ncicStore.getPersonResults.length" id="ncic-search-results-accordion" class="accordion">
            <ncic-search-result-item v-for="(item, index) in ncicStore.getPersonResults" :key="index" :ncicDataItem="item">
                <template #ncic-item-header>
                    <ncic-search-result-person-item-header :personData="item.data as IPersonData" />
                </template>
                <template #ncic-item-content>
                    <ncic-search-result-person-item-content :personData="item.data as IPersonData" />
                </template>
            </ncic-search-result-item>
        </div>
         <div v-else-if="ncicStore.activeTab === NcicSearchType.Vehicle && ncicStore.getVehicleResults.length" id="ncic-search-results-accordion" class="accordion">
            <ncic-search-result-item v-for="(item, index) in ncicStore.getVehicleResults" :key="index" :ncicDataItem="item">
                <template #ncic-item-header>
                    <ncic-search-result-vehicle-item-header :vehicleData="item.data as IVehicleData" />
                </template>
                <template #ncic-item-content>
                    <ncic-search-result-vehicle-item-content :vehicleData="item.data as IVehicleData" />
                </template>
            </ncic-search-result-item>
        </div> -->
<!--         <div v-else>No results found.</div> -->
    </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

import { ServiceRegistry } from "@forms/services";
import { NcicDataItemType } from "../models/ncic-data-item";
//import { IVehicleData } from '../models/data/vehicle-data';
import { NcicService } from "../services/ncic-service";

import NcicSearchResultItem from "./ncic-search-result-item.vue";
import NcicSearchResultPersonItemHeader from "./ncic-search-result-person-item-header.vue";
import NcicSearchResultPersonItemContent from "./ncic-search-result-person-item-content.vue";
/* import NcicSearchResultVehicleItemHeader from "./ncic-search-result-vehicle-item-header.vue";
import NcicSearchResultVehicleItemContent from "./ncic-search-result-vehicle-item-content.vue"; */

const serviceRegistry = ServiceRegistry.get();
const ncicService = serviceRegistry.getService<NcicService>("ncic-service");

if (!ncicService) throw new Error("The ncic service was not found or is not registered.");

const isLoading = ref(true);

const personData = await ncicService.getPersonData("1234");
const personResults = personData.map(item => ({ type: NcicDataItemType.Person, data: item }));

isLoading.value = false;


</script>
