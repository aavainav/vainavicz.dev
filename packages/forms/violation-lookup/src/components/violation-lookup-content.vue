<template>
    <f-async-loader :op="async () => violationLookupService.getViolations()" :inject="true">
            <template v-slot:default="props: IViolationLookupResult" v-slot:loading>
                <f-list-group v-if="props.totalCount === 0">
                    <f-list-group-item>
                        No violations were found.
                    </f-list-group-item>
                </f-list-group>
                <f-list-group v-else>
                        <f-list-group-item
                            v-for="(violation, index) in props.violations"
                            :key="index"
                            :onClick="() => console.log('test')"
                        >
                            {{ violation.code }} - {{ violation.description }}
                    </f-list-group-item>
                </f-list-group>
            </template>
    </f-async-loader>
</template>

<script setup lang="ts">
import { FAsyncLoader, FListGroup, FListGroupItem } from "@forms/core";
import { ServiceRegistry } from "@forms/service-registry";
import { IViolationLookupResult,ViolationLookupService } from "../services/violation-lookup-service";

const serviceRegistry = ServiceRegistry.get();
const violationLookupService = serviceRegistry.getService<ViolationLookupService>('violation-lookup-service');
</script>