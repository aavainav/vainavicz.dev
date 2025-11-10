<template>
    <f-async-loader :op="async () => violationLookupService.getViolations()" :inject="false">
        <f-list-group>
            <template v-slot:default="props" v-slot:loading>
                    <f-list-group-item
                        v-for="violation in props.violations"
                        :key="violation.id"
                    >
                        {{ violation.description }}
                </f-list-group-item>
            </template>
        </f-list-group>
    </f-async-loader>
</template>

<script setup lang="ts">
import { FAsyncLoader, FListGroup, FListGroupItem } from "@forms/core";
import { ServiceRegistry } from "@forms/services";
import { ViolationLookupService } from "../services/violation-lookup-service";

const serviceRegistry = ServiceRegistry.get();
const violationLookupService = serviceRegistry.getService<ViolationLookupService>('violation-lookup-service');
</script>