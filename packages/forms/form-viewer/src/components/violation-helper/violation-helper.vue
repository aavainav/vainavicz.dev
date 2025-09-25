<template>
    <ul class="list-group list-group-flush">
        <ViolationDetails
            v-if="violations && violations.length > 0" 
            v-for="(violation, index) in violations" 
            :key="index"
            :violation="violation" />
        <small v-else class="fst-italic align-self-center">All set. <i class="bi bi-hand-thumbs-up"></i></small>
    </ul>
</template>

<script setup lang="ts">
// @name ViolationHelper
import { useFormStore } from "@forms/core";
import ViolationDetails from "./violation-details.vue";

const formStore = useFormStore();
const violations = formStore.getRulesManager?.getViolations();
</script>