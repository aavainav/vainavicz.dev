<template>
    <div id="violation-lookup-content">
        <div class="container-fluid d-flex gap-2 mb-3">
            <input type="text" class="form-control" placeholder="Search Violations..." v-model="searchQuery" />
            <select class="form-select" v-model="selectedCategory" aria-label="violation-lookup-category-select">
                <option>Select category...</option>
                <option v-for="category in Object.keys(ViolationCategory)" :key="category" :value="category">
                    {{ category.charAt(0).toUpperCase() + category.slice(1) }}
                </option>
            </select>
        </div>
        <f-async-loader :op="loadViolations" :inject="true">
                <template v-slot:default>
                    <f-list-group v-if="filteredViolations.length === 0">
                        <f-list-group-item>
                            No violations were found.
                        </f-list-group-item>    
                    </f-list-group>
                    <f-list-group v-else>
                            <!-- TODO: style list group items to include all violation details. -->
                            <f-list-group-item
                                v-for="(violation, index) in filteredViolations"
                                :key="index"
                                :active="selectedViolation?.code === violation.code"
                                :onClick="() => onClickViolation(violation)"
                            >
                                {{ violation.code }} - {{ violation.description }}
                        </f-list-group-item>
                    </f-list-group>
                </template>
        </f-async-loader>
    </div>
</template>

<script setup lang="ts">
import { ref, watch } from "vue";
import { FAsyncLoader, FListGroup, FListGroupItem } from "@forms/core";
import { ServiceRegistry } from "@forms/service-registry";
import { IViolationDetail, ViolationCategory } from "../models/violation-details";
import { ViolationLookupService } from "../services/violation-lookup-service";

const serviceRegistry = ServiceRegistry.get();
const violationLookupService = serviceRegistry.getService<ViolationLookupService>('violation-lookup-service');

const searchQuery = ref<string>("");
// Setting the value here is to default the select to show the placeholder text.
const selectedCategory = ref<string | undefined>("Select category...");
const selectedViolation = ref<IViolationDetail | undefined>(undefined);
const filteredViolations = ref<IViolationDetail[]>([]);

const loadViolations = async () => {
    filteredViolations.value = (await violationLookupService.getViolations()).violations;
};

const onClickViolation = (violation: IViolationDetail) => {
    const matchedViolation = filteredViolations.value.find(v => v.code === violation.code);
    console.log("Clicked violation:", violation);
    selectedViolation.value = matchedViolation;
};

watch([searchQuery, selectedCategory], async ([newSearchQuery, newCategory]) => {   
    if (newCategory === "Select category..." && (!newSearchQuery || newSearchQuery.trim() === "")) {
        filteredViolations.value = (await violationLookupService.getViolations()).violations;
    } else if (newCategory && newCategory !== "Select category...") {
        const result = await violationLookupService.lookupViolationsByCategory(newCategory as ViolationCategory);
        filteredViolations.value = result.violations.filter(v =>
            v.code.toLowerCase().includes(newSearchQuery.toLowerCase()) ||
            v.description.toLowerCase().includes(newSearchQuery.toLowerCase())
        );
    } else {
        const result = await violationLookupService.getViolations();
        filteredViolations.value = result.violations.filter(v =>
            v.code.toLowerCase().includes(newSearchQuery.toLowerCase()) ||
            v.description.toLowerCase().includes(newSearchQuery.toLowerCase())
        );
    }
});
</script>