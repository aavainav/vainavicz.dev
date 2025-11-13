<template>
    <div id="ncic-search-window">
        <ul class="nav nav-tabs">
            <li class="nav-item" v-for="type in Object.values(NcicSearchType)" :key="type">
                <button
                    class="nav-link rounded-0"
                    :class="{ 'active': activeNcicSearchType === type }"
                    aria-current="page"
                    @click.prevent="activeNcicSearchType = type">
                        <i class="bi" :class="getTabIcon(type)"></i>
                </button>
            </li>
        </ul>
        <component :is="activeTabComponent" :type="activeNcicSearchType" />
    </div>  
</template>

<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { NcicSearchType } from "../models/ncic-data-search";

import NcicSearchPersonTabContent from "./ncic-search-person-tab-content.vue";
import NcicSearchVehicleTabContent from "./ncic-search-vehicle-tab-content.vue";

const activeNcicSearchType = ref<NcicSearchType>(NcicSearchType.person);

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

const results = ref([]);
const newResults = watch(results, (newVal) => {
    console.log("Results updated in ncic-search-window:", newVal);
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