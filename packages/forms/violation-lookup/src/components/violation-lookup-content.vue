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
                                :onClick="() => { selectedViolation = violation }"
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
import { IViolationLookupResult, ViolationLookupService } from "../services/violation-lookup-service";

const serviceRegistry = ServiceRegistry.get();
const violationLookupService = serviceRegistry.getService<ViolationLookupService>('violation-lookup-service');

const searchQuery = ref<string>("");
// Setting the value here is to default the select to show the placeholder text.
const selectedCategory = ref<string | undefined>("Select category...");
const selectedViolation = ref<IViolationDetail | undefined>(undefined);
const violations = ref<IViolationLookupResult>({ violations: [], totalCount: 0 });
const filteredViolations = ref<IViolationDetail[]>([]);

const loadViolations = async () => {
    violations.value = await violationLookupService.getViolations();
};

watch([searchQuery, selectedCategory], async ([newSearchQuery, newCategory]) => {
    if (newCategory === "Select category..." && (!newSearchQuery || newSearchQuery.trim() === "")) {
        filteredViolations.value = violations.value.violations;
    } else if (newCategory) {
        const result = await violationLookupService.lookupViolationsByCategory(newCategory as ViolationCategory);
        filteredViolations.value = result.violations;
    } else {
        const result = await violationLookupService.lookupViolation(newSearchQuery);
        filteredViolations.value = result.violations;
    }
});
</script>