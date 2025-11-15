<template>
    <div id="violation-lookup-content">
        <input type="text" class="form-control mb-3" placeholder="Search Violations..." v-model="searchQuery" />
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
                            >
                                
                                {{ violation.code }} - {{ violation.description }}
                        </f-list-group-item>
                    </f-list-group>
                </template>
        </f-async-loader>
    </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import { FAsyncLoader, FListGroup, FListGroupItem } from "@forms/core";
import { ServiceRegistry } from "@forms/service-registry";
import { IViolationLookupResult,ViolationLookupService } from "../services/violation-lookup-service";

const serviceRegistry = ServiceRegistry.get();
const violationLookupService = serviceRegistry.getService<ViolationLookupService>('violation-lookup-service');

const searchQuery = ref<string>("");
const violations = ref<IViolationLookupResult>({ violations: [], totalCount: 0 });

const loadViolations = async () => {
    violations.value = await violationLookupService.getViolations();
};

const filteredViolations = computed(() =>
    violations.value.violations.filter((violation) =>
        `${violation.code} ${violation.description}`
            .toLowerCase()
            .includes(searchQuery.value.toLowerCase())
    )
);
</script>