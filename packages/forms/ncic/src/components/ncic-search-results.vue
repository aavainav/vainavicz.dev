<template>
    <div id="ncic-search-results">
        <div v-if="isLoading">Loading...</div>
        <ncic-search-result-item v-else v-for="(item, index) in personData" :key="index" :ncicDataItem="item" />
    </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { ServiceRegistry } from "@forms/services";

import { NcicService } from "../services/ncic-service";

import NcicSearchResultItem from "./ncic-search-result-item.vue";

const serviceRegistry = ServiceRegistry.get();
const ncicService = serviceRegistry.getService<NcicService>("ncic-service");

if (!ncicService) throw new Error("The ncic service was not found or is not registered.");

const isLoading = ref(true);

const personData = await ncicService.getPersonData("1234");

isLoading.value = false;


</script>
