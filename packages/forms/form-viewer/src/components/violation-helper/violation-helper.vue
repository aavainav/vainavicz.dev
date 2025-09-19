<template>
    <ul class="list-group list-group-flush">
        <ViolationDetails 
            v-for="(violation, index) in formStore.getRulesManager?.getViolations()" 
            :key="index"
            :violation="violation" />
    </ul>
</template>

<script setup lang="ts">
// @name ViolationHelper
import { useFormStore } from "@forms/core";
import ViolationDetails from "./violation-details.vue";

const formStore = useFormStore();
</script>