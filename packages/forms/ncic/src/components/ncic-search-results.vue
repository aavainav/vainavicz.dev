<template>
    <div id="ncic-search-results">
        <div v-if="isLoading">Loading...</div>

        <f-draggable-item v-for="(item, index) in personData" :key="index" :item-data="item">
            <ncic-search-result-item :ncicDataItem="item">
            </ncic-search-result-item>
        </f-draggable-item>
    </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { FDraggableItem } from "@forms/core";
import { ServiceRegistry } from "@forms/services";
//import { IVehicleData } from '../models/data/vehicle-data';
import { NcicService } from "../services/ncic-service";

import NcicSearchResultItem from "./ncic-search-result-item.vue";

const serviceRegistry = ServiceRegistry.get();
const ncicService = serviceRegistry.getService<NcicService>("ncic-service");

if (!ncicService) throw new Error("The ncic service was not found or is not registered.");

const isLoading = ref(true);

const personData = await ncicService.getPersonData("1234");

isLoading.value = false;


</script>
